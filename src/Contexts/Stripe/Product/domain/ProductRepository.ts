import { StripeProduct } from "./StripeProduct"

export interface ProductRepository {
  createProduct(name: string, description: string): Promise<string>
  updateProduct(product: StripeProduct): Promise<void>
}
