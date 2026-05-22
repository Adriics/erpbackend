import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Id } from "./ValueObjects/Id"
import { Subtotal } from "./ValueObjects/Subtotal"
import { BudgetStatus } from "./ValueObjects/BudgetStatus"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { BudgetAccepted } from "./Events/BudgetAccepted"
import { Tax } from "./ValueObjects/Tax"
import { Total } from "./ValueObjects/Total"

export class Budget extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly leadId: Id,
    readonly userId: Id,
    readonly subtotal: Subtotal,
    readonly tax: Tax,
    readonly total: Total,
    readonly status: BudgetStatus,
    readonly createdAt: CreatedAt,
    readonly updatedAt: UpdatedAt,
  ) {
    super()
  }

  static create(
    id: Id,
    leadId: Id,
    userId: Id,
    subtotal: Subtotal,
    tax: Tax,
    total: Total,
  ): Budget {
    return new Budget(
      id,
      leadId,
      userId,
      subtotal,
      tax,
      total,
      BudgetStatus.PENDING,
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
    )
  }

  accept(): Budget {
    const updatedBudget = new Budget(
      this.id,
      this.leadId,
      this.userId,
      this.subtotal,
      this.tax,
      this.total,
      BudgetStatus.ACCEPTED,
      this.createdAt,
      new UpdatedAt(new Date()),
    )
    updatedBudget.record(
      new BudgetAccepted(
        this.id.valueOf(),
        this.leadId.valueOf(),
        this.userId.valueOf(),
        this.total.valueOf(),
      ),
    )

    return updatedBudget
  }

  reject(): Budget {
    return new Budget(
      this.id,
      this.leadId,
      this.userId,
      this.subtotal,
      this.tax,
      this.total,
      BudgetStatus.REJECTED,
      this.createdAt,
      new UpdatedAt(new Date()),
    )
  }

  changeStatus(status: string): Budget {
    if (status === BudgetStatus.ACCEPTED) {
      return this.accept()
    } else if (status === BudgetStatus.REJECTED) {
      return this.reject()
    } else {
      throw new Error(`Invalid status: ${status}`)
    }
  }
}
