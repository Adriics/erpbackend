import Stripe from "stripe"
import { StripeHttpRepositoryDefinition } from "../domain/persistence/StripeHttpRepositoryDefinition"

export class StripeHttpRepository extends StripeHttpRepositoryDefinition {
  protected client: InstanceType<typeof Stripe>

  constructor() {
    super()
    this.client = new Stripe(process.env.STRIPE_SECRET_KEY as string)
  }
}
