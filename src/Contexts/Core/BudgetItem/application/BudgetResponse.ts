import { Budget } from "../domain/BudgetItem"
import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type BudgetResponseBody = {
  readonly id: string
  readonly leadId: string
  readonly userId: string
  readonly productId: string
  readonly amount: string
  readonly status: string
  readonly createdAt: Date
}

export class BudgetResponse implements QueryResponse<BudgetResponseBody> {
  response: BudgetResponseBody

  constructor(budget: Budget) {
    this.response = {
      id: budget.id.valueOf(),
      leadId: budget.leadId.valueOf(),
      userId: budget.userId.valueOf(),
      productId: budget.productId.valueOf(),
      amount: budget.amount.toString(),
      status: budget.status.valueOf(),
      createdAt: budget.createdAt.valueOf(),
    }
  }
}
