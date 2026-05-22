import { Product } from "@Core/Product/domain/Product"
import { ProductRepository } from "@Core/Product/domain/ProductRepository"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export class FinderById {
  constructor(private readonly repository: ProductRepository) { }

  async find(id: Id): Promise<Nullable<Product>> {
    const product = await this.repository.find(id)
    return product
  }
}
