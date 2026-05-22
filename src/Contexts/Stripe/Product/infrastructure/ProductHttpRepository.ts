import { StripeHttpRepository } from "../../Shared/persistence/StripeHttpRepository"
import { StripeProduct } from "../domain/StripeProduct"
import { ProductRepository } from "../domain/ProductRepository"

export class ProductHttpRepository
  extends StripeHttpRepository
  implements ProductRepository
{
  async createProduct(name: string, description: string): Promise<string> {
    const response = await this.client.products.create({ name, description })
    return response.id
  }

  async updateProduct(product: StripeProduct): Promise<void> {
    await this.client.products.update(product.id, {
      name: product.name,
      description: product.description,
    })
  }
}
