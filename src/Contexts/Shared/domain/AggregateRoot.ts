import { DomainEvent } from "./EventBus/DomainEvent"

export abstract class AggregateRoot {
  private domainEvents: DomainEvent[] = []

  record(event: DomainEvent): void {
    this.domainEvents.push(event)
  }

  pullDomainEvents(): DomainEvent[] {
    const events = [...this.domainEvents]
    this.domainEvents = []
    return events
  }
}
