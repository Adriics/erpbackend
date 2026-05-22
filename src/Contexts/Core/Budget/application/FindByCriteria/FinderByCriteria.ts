import { Budget } from "@Core/Budget/domain/Budget"
import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { Criteria } from "@Shared/domain/Criteria/Criteria"

export class FinderByCriteria {
  constructor(private readonly repository: BudgetRepository) {}

  async find(criteria: Criteria): Promise<Array<Budget>> {
    const results = await this.repository.search(criteria)
    return results
  }
}
