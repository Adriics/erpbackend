import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type InvoiceWithDetailsResponseBody = {
  readonly id: string
  readonly budgetId?: string
  readonly leadName: string
  readonly userName: string
  readonly amount: number
  readonly status: string
  readonly stripePaymentLink: string
  readonly stripeSessionId: string
  readonly createdAt: Date
  readonly updatedAt: Date
}

export class InvoiceWithDetailsResponse implements QueryResponse<InvoiceWithDetailsResponseBody> {
  constructor(readonly response: InvoiceWithDetailsResponseBody) {}
}
