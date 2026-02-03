import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import processRepository from "../data/process-repository";
import type {
  CreateProcessDto,
  Process,
  ProcessStatus,
} from "./process.interface";

interface ProcessContextValue {
  process: Process[];
  processStatus: Map<string, ProcessStatus | null>;
  createProcess: (dto: CreateProcessDto) => Promise<void>;
  fetchProcessStatus: (id: string) => Promise<void>;
  isLoading: boolean;
  error: Error | null;
}

const ProcessContext = createContext<ProcessContextValue | null>(null);

export function ProcessProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [process, setProcess] = useState<Process[]>([]);
  const [processStatus, setProcessStatus] = useState<
    Map<string, ProcessStatus | null>
  >(new Map());
  const [error, setError] = useState<Error | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  const createProcess = useCallback(async (dto: CreateProcessDto) => {
    //TODO -> Regex Validation a-zA-Z0-9.
    setIsLoading(true);
    setError(null);
    try {
      const result = await processRepository.createProcess(dto);
      setProcess((prev) => [...prev, result]);
      setProcessStatus((prev) => {
        const next = new Map(prev);
        next.set(result.id, null);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchProcessStatus = useCallback(async (id: string) => {
    setIsLoading(true);
    setError(null);
    try {
      controllerRef.current?.abort();
      controllerRef.current = new AbortController();

      const result = await processRepository.getProcess({ id, signal: controllerRef.current?.signal });
      setProcessStatus((prev) => {
        const next = new Map(prev);
        next.set(id, result);
        return next;
      });
    } catch (err) {
      setError(err instanceof Error ? err : new Error(String(err)));
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    console.log('processStatus', process);
    if (process.length === 0) return;
    if (processStatus.get(process[0].id)?.status === 'pending') {
      controllerRef.current?.abort();
      fetchProcessStatus(process[0].id);
    }

    return () => {
      controllerRef.current?.abort();
    };
  }, [processStatus]);

  const value: ProcessContextValue = {
    process,
    processStatus,
    createProcess,
    fetchProcessStatus,
    isLoading,
    error,
  };

  return (
    <ProcessContext.Provider value={value}>{children}</ProcessContext.Provider>
  );
}

function useProcessContext() {
  const ctx = useContext(ProcessContext);
  if (ctx == null) {
    throw new Error("useProcessContext must be used within ProcessProvider");
  }
  return ctx;
}


export function useProcess() {
  return useProcessContext();
}
