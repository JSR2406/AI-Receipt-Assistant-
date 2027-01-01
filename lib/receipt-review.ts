import { timingSafeEqual } from "node:crypto"

export const MAX_FILE_BYTES = 4 * 1024 * 1024
const MAX_MULTIPART_BYTES = MAX_FILE_BYTES + 64 * 1024
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const

export function reviewerDenied(request: Request, env: Record<string, string | undefined> = process.env): Response | null {
  const password = env.RECEIPT_REVIEWER_PASSWORD
  if (env.RECEIPT_PRIVATE_REVIEWER !== "1" || !password || !/^[A-Za-z0-9_-]{32,128}$/.test(password)) {
    return Response.json({error: "Private reviewer mode is not configured"}, {status: 503, headers: {"Cache-Control": "no-store"}})
  }
  const expected = Buffer.from("Basic " + Buffer.from("reviewer:" + password).toString("base64"))
  const supplied = Buffer.from(request.headers.get("authorization") ?? "")
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
    return Response.json({error: "Authentication required"}, {status: 401, headers: {"WWW-Authenticate": 'Basic realm="Receipt reviewer", charset="UTF-8"', "Cache-Control": "no-store"}})
  }
  return null
}

export function persistenceUnavailable(): Response {
  return Response.json({error: "Invoice storage disabled pending isolated workspace and owner authorization"}, {status: 503, headers: {"Cache-Control":"no-store"}})
}

export function uploadEnvelopeError(headers: Headers): Response | null {
  const length = headers.get("content-length")
  if (!length || !/^\d+$/.test(length)) return Response.json({error: "Content-Length required"}, {status: 411})
  if (Number(length) > MAX_MULTIPART_BYTES) return Response.json({error: "Upload too large"}, {status: 413})
  if (!headers.get("content-type")?.toLowerCase().startsWith("multipart/form-data;")) return Response.json({error: "Multipart file required"}, {status: 415})
  return null
}
export async function validateImage(file: FormDataEntryValue | null): Promise<Response | null> {
  if (!(file instanceof File) || file.size === 0) return Response.json({error: "Non-empty image required"}, {status: 400})
  if (file.size > MAX_FILE_BYTES) return Response.json({error: "Image exceeds 4 MiB"}, {status: 413})
  const b = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const starts = (...prefix: number[]) => prefix.every((v, i) => b[i] === v)
  const isJpeg = file.type === "image/jpeg" && starts(255,216,255)
  const isPng = file.type === "image/png" && starts(137,80,78,71,13,10,26,10)
  const isWebp = file.type === "image/webp" && starts(82,73,70,70) && b[8] === 87 && b[9] === 69 && b[10] === 66 && b[11] === 80
  return isJpeg || isPng || isWebp ? null : Response.json({error: "Only JPEG, PNG or WebP images supported"}, {status: 415})
}
export function hasUncertainFields(value: Record<string, unknown>): boolean {
  return ["invoiceNumber","supplier","invoiceDate","amount","currency","invoiceType"].some(key => value[key] === null || value[key] === undefined || (typeof value[key] === "string" && !(value[key] as string).trim()))
}

export async function boundedMultipart(request: Request): Promise<FormData | Response> {
  const reader = request.body?.getReader()
  if (!reader) return Response.json({error:"Missing body"},{status:400})
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    for (;;) {
      const {done,value} = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_MULTIPART_BYTES) {
        await reader.cancel()
        return Response.json({error:"Upload too large"},{status:413})
      }
      chunks.push(value)
    }
    const body = Buffer.concat(chunks)
    return await new Response(body, {headers:{"Content-Type": request.headers.get("content-type")!}}).formData()
  } catch {
    return Response.json({error:"Invalid multipart upload"},{status:400})
  }
}
