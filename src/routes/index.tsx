import { createFileRoute } from '@tanstack/react-router'
import CreateProcess from '@/feature/process/ui/create-process'
import { Card, CardContent } from '@mui/material'
import ListHash from '@/feature/process/ui/list-hash'
import { ProcessProvider } from '@/feature/process/domain/process-context'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <ProcessProvider>
      <div className="flex flex-col items-center justify-center h-screen">
        <Card sx={{ minWidth: 275 }}>
          <CardContent>
            <CreateProcess />

            <ListHash />
          </CardContent>
        </Card>
      </div>
    </ProcessProvider>
  )
}
