import { Product } from "../domain/Product"
import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type ProductResponseBody = {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly price: number
  readonly stock: number
  readonly category: string
  readonly createdAt: Date
  readonly updatedAt: Date
}

export class ProductResponse implements QueryResponse<ProductResponseBody> {
  response: ProductResponseBody

  constructor(product: Product) {
    this.response = {
      id: product.id.valueOf(),
      name: product.name.valueOf(),
      description: product.description.valueOf(),
      price: Number(product.price.valueOf()),
      stock: Number(product.stock.valueOf()),
      category: product.category.valueOf(),
      createdAt: product.createdAt.valueOf(),
      updatedAt: product.updatedAt.valueOf(),
    }
  }
}
