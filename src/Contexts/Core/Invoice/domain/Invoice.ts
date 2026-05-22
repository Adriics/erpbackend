import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Id } from "./ValueObjects/Id"
import { Amount } from "./ValueObjects/Amount"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { InvoiceStatus } from "./ValueObjects/InvoiceStatus"
import { StripePaymentLink } from "./ValueObjects/StripePaymentLink"
import { Nullable } from "@Shared/domain/Nullable"
import { StripeSessionId } from "./ValueObjects/StripeSessionId"
import { InvoicePaid } from "./Events/InvoicePaid"

export class Invoice extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly budgetId: Id,
    readonly leadId: Id,
    readonly userId: Id,
    readonly amount: Amount,
    readonly status: InvoiceStatus,
    readonly stripePaymentLink: Nullable<StripePaymentLink>,
    readonly stripeSessionId: StripeSessionId,
    readonly createdAt: CreatedAt,
    readonly updatedAt: UpdatedAt,
  ) {
    super()
  }

  static create(
    id: Id,
    budgetId: Id,
    leadId: Id,
    userId: Id,
    amount: Amount,
    status: InvoiceStatus,
    stripePaymentLink: StripePaymentLink,
    stripeSessionId: StripeSessionId,
  ): Invoice {
    return new Invoice(
      id,
      budgetId,
      leadId,
      userId,
      amount,
      status,
      stripePaymentLink,
      stripeSessionId,
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
    )
  }

  updateStatus(status: InvoiceStatus): Invoice {
    const updatedInvoice = new Invoice(
      this.id,
      this.budgetId,
      this.leadId,
      this.userId,
      this.amount,
      status,
      this.stripePaymentLink,
      this.stripeSessionId,
      this.createdAt,
      new UpdatedAt(new Date()),
    )
    return updatedInvoice
  }

  markAsPaid(): Invoice {
    if (this.status === InvoiceStatus.PAID) {
      return this
    }

    const updatedInvoice = this.updateStatus(InvoiceStatus.PAID)
    updatedInvoice.record(
      new InvoicePaid(this.id.valueOf(), this.budgetId.valueOf()),
    )
    return updatedInvoice
  }
}
