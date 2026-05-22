import Stripe from "stripe"

export abstract class StripeHttpRepositoryDefinition {
  protected abstract client: InstanceType<typeof Stripe>
}
