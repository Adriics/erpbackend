import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type InvoicePdfData = {
  invoice: {
    id: string
    amount: number
    subtotal: number
    tax: number
    status: string
    createdAt: Date
    stripePaymentLink: string | null
  }
  lead: {
    name: string
    email: string
    phone: string
  }
  items: Array<{
    productName: string
    quantity: number
    unitPrice: number
    total: number
  }>
}

export class InvoicePdfResponse implements QueryResponse<InvoicePdfData> {
  constructor(readonly response: InvoicePdfData) {}
}
