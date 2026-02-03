import { http } from "@/api/http";
import type { CreateProcessDto, GetProcessDto, Process, ProcessStatus } from "../domain/process.interface.ts";

class ProcessRepository {
  private endpoint = '/process';

  async createProcess(process: CreateProcessDto): Promise<Process> {
    const response = await http.post(this.endpoint, process)
    return response.data
  }

  async getProcess(payload: GetProcessDto): Promise<ProcessStatus> {
    const response = await http.get(`${this.endpoint}/${payload.id}`, {
      signal: payload.signal,
    })
    return response.data
  }
}

const processRepository = new ProcessRepository()

export default processRepository;