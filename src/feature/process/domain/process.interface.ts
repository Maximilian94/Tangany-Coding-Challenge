export interface CreateProcessDto {
    payload: string;
}

export interface Process {
    id: string;
}

export interface GetProcessDto {
    id: string;
    signal: AbortSignal;
}

export type ProcessStatusOptions = "pending" | "completed" | "failed";

export type ProcessStatus = {
    status: ProcessStatusOptions;
    hash: string | null;
    error: string | null;
    processingTime: number;
}
