import type React from "react"
import type { Metadata } from "next"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"
import { ReactErrorBoundary } from "@/components/error-reporter"

export const metadata:Metadata = {
  title:"AI Receipt Assistant · Private reviewer",
  description:"Fail-closed private invoice recognition reviewer. Shared storage disabled; live recognition opt-in only.",
  robots:{index:false,follow:false},
}
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang="en"><body className="font-sans antialiased"><ReactErrorBoundary>{children}</ReactErrorBoundary><Toaster/></body></html>
}
