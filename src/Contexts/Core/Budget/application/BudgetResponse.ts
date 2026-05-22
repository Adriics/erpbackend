import { Budget } from "../domain/Budget"
import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type BudgetResponseBody = {
  readonly id: string
  readonly leadId: string
  readonly userId: string
  readonly status: string
  readonly subtotal: number
  readonly tax: number
  readonly total: number
  readonly createdAt: Date
}

export class BudgetResponse implements QueryResponse<BudgetResponseBody> {
  response: BudgetResponseBody

  constructor(budget: Budget) {
    this.response = {
      id: budget.id.valueOf(),
      leadId: budget.leadId.valueOf(),
      userId: budget.userId.valueOf(),
      status: budget.status.valueOf(),
      subtotal: budget.subtotal.valueOf(),
      tax: budget.tax.valueOf(),
      total: budget.total.valueOf(),
      createdAt: budget.createdAt.valueOf(),
    }
  }
}
