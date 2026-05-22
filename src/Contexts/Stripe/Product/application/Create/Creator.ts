import { ProductRepository } from "../../domain/ProductRepository"
import { PriceRepository } from "../../../Price/domain/PriceRepository"

export class Creator {
  constructor(
    private readonly productRepository: ProductRepository,
    private readonly priceRepository: PriceRepository,
  ) {}

  async run(
    name: string,
    description: string,
    amount: number,
  ): Promise<{ stripeProductId: string; stripePriceId: string }> {
    const stripeProductId = await this.productRepository.createProduct(
      name,
      description,
    )
    const stripePriceId = await this.priceRepository.createPrice(
      stripeProductId,
      amount,
    )
    return { stripeProductId, stripePriceId }
  }
}
