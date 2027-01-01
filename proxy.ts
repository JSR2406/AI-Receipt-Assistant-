import { NextResponse } from "next/server"
import { reviewerDenied } from "@/lib/receipt-review"

export function proxy(request: Request) {
  return reviewerDenied(request) ?? NextResponse.next()
}
export const config = { matcher: ["/", "/api/:path*"] }
