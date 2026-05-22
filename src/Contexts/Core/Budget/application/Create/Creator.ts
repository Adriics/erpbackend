import { Budget } from "@Core/Budget/domain/Budget"
import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { BudgetAlreadyExistsById } from "@Core/Budget/domain/Errors/BudgetAlreadyExistsById"
import { Subtotal } from "@Core/Budget/domain/ValueObjects/Subtotal"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { BudgetItemRepository } from "@Core/BudgetItem/domain/BudgetItemRepository"
import { Tax } from "@Core/Budget/domain/ValueObjects/Tax"
import { Total } from "@Core/Budget/domain/ValueObjects/Total"
import { BudgetItem } from "@Core/BudgetItem/domain/BudgetItem"
import { Uuid } from "@Shared/domain/ValueObjects/Uuid"
import { Quantity } from "@Core/BudgetItem/domain/ValueObjects/Quantity"
import { UnitPrice } from "@Core/BudgetItem/domain/ValueObjects/UnitPrice"

type ItemInput = {
  productId: string
  quantity: number
  unitPrice: number
}

export class Creator {
  constructor(
    readonly repository: BudgetRepository,
    private readonly budgetItemRepository: BudgetItemRepository,
  ) {}

  async run(id: Id, leadId: Id, userId: Id, items: ItemInput[]) {
    await this.checkIfBudgetAlreadyExists(id)

    const subtotalValue = items.reduce(
      (acc, item) => acc + item.unitPrice * item.quantity,
      0,
    )
    const taxValue = subtotalValue * 0.21
    const totalValue = subtotalValue + taxValue

    const budget = Budget.create(
      id,
      leadId,
      userId,
      new Subtotal(subtotalValue),
      new Tax(taxValue),
      new Total(totalValue),
    )

    await this.repository.persist(budget)

    for (const item of items) {
      const budgetItem = BudgetItem.create(
        new Id(Uuid.random().toString()),
        id,
        new Id(item.productId),
        new Quantity(item.quantity),
        new UnitPrice(item.unitPrice),
      )

      await this.budgetItemRepository.persist(budgetItem)
    }
  }

  private async checkIfBudgetAlreadyExists(id: Id): Promise<void> {
    const existingBudget = await this.repository.find(id)

    if (existingBudget) {
      throw new BudgetAlreadyExistsById(id)
    }
  }
}
