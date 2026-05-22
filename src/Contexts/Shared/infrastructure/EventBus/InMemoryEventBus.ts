import { EventBus } from "@Shared/domain/EventBus/EventBus"
import { DomainEvent } from "@Shared/domain/EventBus/DomainEvent"
import { DomainEventSubscriber } from "@Shared/domain/EventBus/DomainEventSubscriber"
import { DomainEventMapping } from "./DomainEventMapping"

export class InMemoryEventBus implements EventBus {
  private subscribers: Map<string, DomainEventSubscriber<DomainEvent>[]> =
    new Map()

  async publish(events: DomainEvent[]): Promise<void> {
    for (const event of events) {
      const subs = this.subscribers.get(event.eventName) ?? []
      for (const sub of subs) {
        await sub.on(event)
      }
    }
  }

  addSubscribers(subscribers: DomainEventSubscriber<DomainEvent>[]): void {
    for (const subscriber of subscribers) {
      for (const eventClass of subscriber.subscribedTo()) {
        const existing = this.subscribers.get(eventClass.EVENT_NAME) ?? []
        this.subscribers.set(eventClass.EVENT_NAME, [...existing, subscriber])
      }
    }
  }

  setDomainEventMapping(domainEventMapping: DomainEventMapping): void {}
  async start(): Promise<void> {}
  async startPublisher(): Promise<void> {}
}
