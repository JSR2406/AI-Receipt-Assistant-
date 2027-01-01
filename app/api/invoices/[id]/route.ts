import { reviewerDenied, persistenceUnavailable } from "@/lib/receipt-review"

// No authenticated owner-to-record mapping exists for the legacy shared store.
export async function PATCH(request: Request) {
  return reviewerDenied(request) ?? persistenceUnavailable()
}

export async function DELETE(request: Request) {
  return reviewerDenied(request) ?? persistenceUnavailable()
}
