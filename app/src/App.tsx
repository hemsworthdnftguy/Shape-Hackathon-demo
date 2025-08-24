import { useState } from 'react'
import { Button } from './components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-dvh bg-background text-foreground flex items-center justify-center p-8">
      <div className="max-w-md text-center space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Vite + React + Tailwind</h1>
        <p className="text-muted-foreground">Tailwind is configured. Below is a shadcn-style Button.</p>
        <div className="space-x-3">
          <Button onClick={() => setCount((c) => c + 1)}>Count is {count}</Button>
          <Button variant="secondary">Secondary</Button>
        </div>
      </div>
    </div>
  )
}

export default App
