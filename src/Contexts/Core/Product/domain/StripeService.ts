// dominio
export interface StripeService {
  createProduct(name: string, description: string): Promise<string>
  createPrice(stripeProductId: string, price: number): Promise<string>
}
