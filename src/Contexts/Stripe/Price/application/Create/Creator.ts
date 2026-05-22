import { PriceRepository } from "../../domain/PriceRepository"

export class Creator {
  constructor(private readonly repository: PriceRepository) {}

  async run(stripeProductId: string, amount: number): Promise<string> {
    return await this.repository.createPrice(stripeProductId, amount)
  }
}
