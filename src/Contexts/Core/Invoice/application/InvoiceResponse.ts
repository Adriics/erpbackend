import { Invoice } from "../domain/Invoice"
import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type InvoiceResponseBody = {
  readonly id: string
  readonly budgetId: string
  readonly leadId: string
  readonly userId: string
  readonly amount: number
  readonly status: string
  readonly stripePaymentLink: string | null
  readonly stripeSessionId: string | null
  readonly createdAt: Date
}

export class InvoiceResponse implements QueryResponse<InvoiceResponseBody> {
  response: InvoiceResponseBody

  constructor(invoice: Invoice) {
    this.response = {
      id: invoice.id.valueOf(),
      budgetId: invoice.budgetId.valueOf(),
      leadId: invoice.leadId.valueOf(),
      userId: invoice.userId.valueOf(),
      amount: Number(invoice.amount.valueOf()),
      status: invoice.status.valueOf(),
      stripePaymentLink: invoice.stripePaymentLink?.valueOf() ?? null,
      stripeSessionId: invoice.stripeSessionId?.valueOf() ?? null,
      createdAt: invoice.createdAt.valueOf(),
    }
  }
}
