import { Budget } from "@Core/Budget/domain/Budget"
import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { BudgetAlreadyExistsById } from "@Core/Budget/domain/Errors/BudgetAlreadyExistsById"
import { Amount } from "@Core/Budget/domain/ValueObjects/Subtotal"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"

export class Creator {
  constructor(readonly repository: BudgetRepository) {}

  async run(id: Id, leadId: Id, userId: Id, productId: Id, amount: Amount) {
    await this.checkIfBudgetAlreadyExists(id)

    const budget = Budget.create(id, leadId, userId, productId, amount)

    await this.repository.persist(budget)
  }

  private async checkIfBudgetAlreadyExists(id: Id): Promise<void> {
    const existingBudget = await this.repository.find(id)

    if (existingBudget) {
      throw new BudgetAlreadyExistsById(id)
    }
  }
}
