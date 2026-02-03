import { useEffect } from "react";
import { useProcess } from "../domain/process-context";
import { Button, Typography } from "@mui/material";

export default function ListHash() {
    const { processStatus, process, fetchProcessStatus, isLoading } = useProcess();

    return <div className="flex flex-col gap-4">
        <div className="flex gap-4">
            <Typography variant="h6">Track your status</Typography>
            <Button variant="contained" color="primary" type="submit" onClick={() => fetchProcessStatus(process[0].id)}>Fetch Status</Button>
        </div>

        {isLoading && <div>Loading...</div>}

        <ul>
            {Array.from(processStatus.entries()).map(([id, processStatus]) => (
                <li key={id} className="flex gap-4">
                    <Typography variant="body1">Status</Typography>
                    {processStatus?.status}</li>
            ))}
        </ul>
    </div>
}