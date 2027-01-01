"use client"

import { useState, useEffect } from "react"
import { Sparkles } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { InvoiceUpload } from "./invoice-upload"
import { InvoiceForm } from "./invoice-form"
import type { InvoiceData } from "@/lib/invoice-schema"

export function InvoiceManager() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [recognized, setRecognized] = useState<{data: InvoiceData; file: File; url: string} | null>(null)
  useEffect(() => () => { if (recognized) URL.revokeObjectURL(recognized.url) }, [recognized])
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl p-4 md:p-6 space-y-6">
        <Card className="bg-gradient-to-br from-card to-muted/30 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-primary mb-2"><Sparkles className="h-5 w-5" /><span className="text-sm font-medium">Private reviewer</span></div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">AI Receipt Assistant</h1>
            <p className="text-muted-foreground mb-6">Use synthetic receipt images only. Validate extracted values against the original. Saving, shared storage and attachments are disabled pending owner authorization.</p>
            <InvoiceUpload onRecognized={(data, file) => setRecognized({data, file, url: URL.createObjectURL(file)})} isProcessing={isProcessing} setIsProcessing={setIsProcessing} />
          </CardContent>
        </Card>
        {recognized && <InvoiceForm key={recognized.url} data={recognized.data} file={recognized.file} previewUrl={recognized.url} onSave={async()=>{}} reviewOnly onCancel={()=>setRecognized(null)} />}
      </div>
    </div>
  )
}
