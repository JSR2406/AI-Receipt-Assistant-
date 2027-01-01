"use client"
import type {ReactNode} from "react"
import {ErrorBoundary} from "react-error-boundary"
function ErrorFallback(){
  return <div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-center p-8"><h1 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h1><p className="text-gray-500 mb-6">An unexpected error occurred. No invoice was saved.</p></div></div>
}
// Never forward error payloads or stack traces to an external parent/window.
export function ReactErrorBoundary({children}:{children:ReactNode}){
  return <ErrorBoundary fallback={<ErrorFallback/>}>{children}</ErrorBoundary>
}
export function ErrorReporter(){return null}
