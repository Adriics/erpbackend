import { Product } from "@Core/Product/domain/Product"
import { ProductRepository } from "@Core/Product/domain/ProductRepository"
import { Criteria } from "@Shared/domain/Criteria/Criteria"

export class FinderByCriteria {
  constructor(private readonly repository: ProductRepository) {}

  async find(criteria: Criteria): Promise<Array<Product>> {
    const results = await this.repository.search(criteria)
    return results
  }
}
