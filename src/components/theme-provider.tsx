"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider data-zylo-id="zylo-844062410361" data-zylo-kind="container" data-zylo-cap="247" {...props}>{children}</NextThemesProvider>
}