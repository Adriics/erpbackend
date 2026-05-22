export interface PriceRepository {
  createPrice(stripeProductId: string, amount: number): Promise<string>
}
