import { DomainEventClass } from "@Shared/domain/EventBus/DomainEvent"

export class DomainEventMapping {
  constructor(readonly mapping: Map<string, DomainEventClass>) {}
}
