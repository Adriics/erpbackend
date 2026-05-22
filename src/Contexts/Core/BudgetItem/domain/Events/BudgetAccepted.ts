import { DomainEvent } from "@Shared/domain/EventBus/DomainEvent"

export class BudgetAccepted extends DomainEvent {
  static readonly EVENT_NAME = "budget.accepted"

  constructor(
    readonly budgetId: string,
    readonly leadId: string,
    readonly userId: string,
    readonly productId: string,
    readonly amount: number,
  ) {
    super(BudgetAccepted.EVENT_NAME, budgetId)
  }

  toPrimitive(): Object {
    return {
      budgetId: this.budgetId,
      leadId: this.leadId,
      userId: this.userId,
      productId: this.productId,
      amount: this.amount,
    }
  }
}
