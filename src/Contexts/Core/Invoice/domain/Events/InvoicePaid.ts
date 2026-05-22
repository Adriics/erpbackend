import { DomainEvent } from "@Shared/domain/EventBus/DomainEvent"

export class InvoicePaid extends DomainEvent {
  static readonly EVENT_NAME = "invoice.paid"

  constructor(
    readonly invoiceId: string,
    readonly budgetId: string,
  ) {
    super(InvoicePaid.EVENT_NAME, invoiceId)
  }

  toPrimitive(): Object {
    return {
      invoiceId: this.invoiceId,
      budgetId: this.budgetId,
    }
  }
}
