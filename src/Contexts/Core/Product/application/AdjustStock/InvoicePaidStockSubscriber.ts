import { DomainEventSubscriber } from "@Shared/domain/EventBus/DomainEventSubscriber"
import { DomainEventClass } from "@Shared/domain/EventBus/DomainEvent"
import { InvoicePaid } from "@Core/Invoice/domain/Events/InvoicePaid"
import { BudgetItemRepository } from "@Core/BudgetItem/domain/BudgetItemRepository"
import { Id } from "@Core/BudgetItem/domain/ValueObjects/Id"
import { StockAdjuster } from "./StockAdjuster"

export class InvoicePaidStockSubscriber
  implements DomainEventSubscriber<InvoicePaid> {
  constructor(
    private readonly budgetItemRepository: BudgetItemRepository,
    private readonly stockAdjuster: StockAdjuster,
  ) { }

  subscribedTo(): Array<DomainEventClass> {
    return [InvoicePaid]
  }

  async on(event: InvoicePaid): Promise<void> {
    const items = await this.budgetItemRepository.findByBudgetId(
      new Id(event.budgetId),
    )

    await this.stockAdjuster.decrement(
      items.map((item) => ({
        productId: item.productId.valueOf(),
        quantity: item.quantity.valueOf(),
      })),
    )
  }
}
