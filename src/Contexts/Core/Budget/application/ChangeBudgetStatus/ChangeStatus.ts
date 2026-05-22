import { Id } from "../../domain/ValueObjects/Id"
import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { BudgetStatus } from "@Core/Budget/domain/ValueObjects/BudgetStatus"
import { BudgetNotFound } from "@Core/Budget/domain/Errors/BudgetNotFound"
import { EventBus } from "@Shared/domain/EventBus/EventBus"

export class ChangeStatus {
  constructor(
    private readonly repository: BudgetRepository,
    private readonly eventBus: EventBus,
  ) {}

  async run(id: Id, status: BudgetStatus) {
    try {
      const budget = await this.repository.find(id)
      console.log("Budget found:", budget)

      if (!budget) throw new BudgetNotFound(id)

      const updatedBudget = budget.changeStatus(status)
      console.log("Updated budget:", updatedBudget)

      await this.repository.persist(updatedBudget)
      console.log("Budget persisted")

      await this.eventBus.publish(updatedBudget.pullDomainEvents())
      console.log("Events published")
    } catch (e) {
      console.log("Error in ChangeStatus:", e)
      throw e
    }
  }
}
