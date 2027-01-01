import { reviewerDenied, persistenceUnavailable } from "@/lib/receipt-review"

// No authenticated owner-to-record mapping exists for the legacy shared store.
export async function GET(request: Request) {
  return reviewerDenied(request) ?? persistenceUnavailable()
}

export async function POST(request: Request) {
  return reviewerDenied(request) ?? persistenceUnavailable()
}
