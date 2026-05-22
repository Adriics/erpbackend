import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Id } from "./ValueObjects/Id"
import { Quantity } from "./ValueObjects/Quantity"
import { UnitPrice } from "./ValueObjects/UnitPrice"

export class BudgetItem extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly budgetId: Id,
    readonly productId: Id,
    readonly quantity: Quantity,
    readonly unitPrice: UnitPrice,
  ) {
    super()
  }

  static create(
    id: Id,
    budgetId: Id,
    productId: Id,
    quantity: Quantity,
    unitPrice: UnitPrice,
  ): BudgetItem {
    return new BudgetItem(id, budgetId, productId, quantity, unitPrice)
  }

  getTotal(): number {
    return this.quantity.valueOf() * this.unitPrice.valueOf()
  }
}
