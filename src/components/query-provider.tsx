"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider data-zylo-id="zylo-e1c8feaa14b3" data-zylo-kind="container" data-zylo-cap="247" client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}