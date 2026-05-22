import { StripeHttpRepository } from "../../Shared/persistence/StripeHttpRepository"
import { PriceRepository } from "../domain/PriceRepository"

export class PriceHttpRepository
  extends StripeHttpRepository
  implements PriceRepository
{
  async createPrice(stripeProductId: string, amount: number): Promise<string> {
    const price = await this.client.prices.create({
      product: stripeProductId,
      unit_amount: Math.round(amount * 100),
      currency: "eur",
    })
    return price.id
  }
}
