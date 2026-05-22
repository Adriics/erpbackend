import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Id } from "./ValueObjects/Id"
import { Name } from "./ValueObjects/Name"
import { Description } from "./ValueObjects/Description"
import { Price } from "./ValueObjects/Price"
import { Stock } from "./ValueObjects/Stock"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { Category } from "./ValueObjects/Category"
import { StripeProductId } from "./ValueObjects/StripeProductId"
import { StripePriceId } from "./ValueObjects/StripePriceId"
import { Nullable } from "@Shared/domain/Nullable"
import { InsufficientStock } from "./Errors/InsufficientStock"

export class Product extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly name: Name,
    readonly description: Description,
    readonly price: Price,
    readonly stock: Stock,
    readonly category: Category,
    readonly stripeProductId: Nullable<StripeProductId>,
    readonly stripePriceId: Nullable<StripePriceId>,
    readonly createdAt: CreatedAt,
    readonly updatedAt: UpdatedAt,
  ) {
    super()
  }

  static create(
    id: Id,
    name: Name,
    description: Description,
    price: Price,
    stock: Stock,
    category: Category,
  ): Product {
    return new Product(
      id,
      name,
      description,
      price,
      stock,
      category,
      null,
      null,
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
    )
  }

  updateStock(stock: Stock): Product {
    return new Product(
      this.id,
      this.name,
      this.description,
      this.price,
      stock,
      this.category,
      this.stripeProductId,
      this.stripePriceId,
      this.createdAt,
      new UpdatedAt(new Date()),
    )
  }

  decreaseStock(quantity: number): Product {
    const newStock = this.stock.valueOf() - quantity
    if (newStock < 0) {
      throw new InsufficientStock(this.id, quantity, this.stock.valueOf())
    }
    return this.updateStock(new Stock(newStock))
  }

  increaseStock(quantity: number): Product {
    return this.updateStock(new Stock(this.stock.valueOf() + quantity))
  }

  updatePrice(price: Price): Product {
    return new Product(
      this.id,
      this.name,
      this.description,
      price,
      this.stock,
      this.category,
      this.stripeProductId,
      this.stripePriceId,
      this.createdAt,
      new UpdatedAt(new Date()),
    )
  }
}
