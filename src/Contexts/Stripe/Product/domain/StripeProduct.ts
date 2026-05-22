import { AggregateRoot } from "@Shared/domain/AggregateRoot"

export class StripeProduct extends AggregateRoot {
  constructor(
    readonly id: string,
    readonly name: string,
    readonly description: string,
    readonly stripeProductId: string,
  ) {
    super()
  }
}
