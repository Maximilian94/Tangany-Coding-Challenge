import { Button, TextField } from "@mui/material"
import { useProcess } from "../domain/process-context";
import { useState } from "react";

const CreateProcess = () => {
    const { createProcess } = useProcess();
    const [draftHash, setDraftHash] = useState<string>('');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        createProcess({ payload: draftHash });
    }

    return <div className="flex  gap-4">
        <form onSubmit={handleSubmit}>
            <TextField
                id="outlined-basic"
                label="Process"
                variant="outlined"
                value={draftHash}
                onChange={(e) => setDraftHash(e.target.value)}
            />

            <Button variant="contained" color="primary" type="submit">Create Hash</Button>
        </form>
    </div>
}

export default CreateProcess