import { DomainEventSubscriber } from "@Shared/domain/EventBus/DomainEventSubscriber"
import { DomainEventClass } from "@Shared/domain/EventBus/DomainEvent"
import { BudgetAccepted } from "@Core/Budget/domain/Events/BudgetAccepted"
import { Creator } from "./Create/Creator"
import { Uuid } from "@Shared/domain/ValueObjects/Uuid"
import { ProductRepository } from "@Core/Product/domain/ProductRepository"

export class BudgetAcceptedSubscriber implements DomainEventSubscriber<BudgetAccepted> {
  constructor(
    private readonly creator: Creator,
  ) { }

  subscribedTo(): Array<DomainEventClass> {
    return [BudgetAccepted]
  }

  async on(event: BudgetAccepted): Promise<void> {
    console.log("BudgetAcceptedSubscriber received event:", event)

    await this.creator.run(
      Uuid.random().toString(),
      event.budgetId,
      event.leadId,
      event.userId,
      event.total,
    )
  }
}
