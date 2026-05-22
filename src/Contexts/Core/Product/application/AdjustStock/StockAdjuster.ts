import { ProductRepository } from "@Core/Product/domain/ProductRepository"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { ProductNotFound } from "@Core/Product/domain/Errors/ProductNotFound"
import { InsufficientStock } from "@Core/Product/domain/Errors/InsufficientStock"

export type StockAdjustmentItem = {
  productId: string
  quantity: number
}

export class StockAdjuster {
  constructor(private readonly productRepository: ProductRepository) { }

  async ensureAvailable(items: StockAdjustmentItem[]): Promise<void> {
    for (const item of items) {
      const product = await this.productRepository.find(new Id(item.productId))
      if (!product) throw new ProductNotFound(new Id(item.productId))
      if (product.stock.valueOf() < item.quantity) {
        throw new InsufficientStock(
          product.id,
          item.quantity,
          product.stock.valueOf(),
        )
      }
    }
  }

  async decrement(items: StockAdjustmentItem[]): Promise<void> {
    for (const item of items) {
      const product = await this.productRepository.find(new Id(item.productId))
      if (!product) throw new ProductNotFound(new Id(item.productId))
      await this.productRepository.persist(product.decreaseStock(item.quantity))
    }
  }

  async restore(items: StockAdjustmentItem[]): Promise<void> {
    for (const item of items) {
      const product = await this.productRepository.find(new Id(item.productId))
      if (!product) throw new ProductNotFound(new Id(item.productId))
      await this.productRepository.persist(product.increaseStock(item.quantity))
    }
  }
}
