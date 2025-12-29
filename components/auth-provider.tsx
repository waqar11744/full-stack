"use client"

import { useAuthListener } from "@/lib/hooks"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  useAuthListener()
  return <>{children}</>
}
