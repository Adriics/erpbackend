import { BudgetStatus } from "./BudgetStatus"

export class BudgetStatusVO {
  private readonly value: BudgetStatus

  constructor(value: string) {
    if (!Object.values(BudgetStatus).includes(value as BudgetStatus)) {
      throw new Error("Invalid BudgetStatus")
    }
    this.value = value as BudgetStatus
  }

  getValue(): BudgetStatus {
    return this.value
  }
}
