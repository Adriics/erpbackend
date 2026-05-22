import { Budget } from "@Core/Budget/domain/Budget"
import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export class FinderById {
  constructor(private readonly repository: BudgetRepository) { }

  async find(id: Id): Promise<Nullable<Budget>> {
    const budget = await this.repository.find(id)
    return budget
  }
}
