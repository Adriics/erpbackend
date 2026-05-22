import { Creator as StripeProductCreator } from "../../../../Stripe/Product/application/Create/Creator"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { Name } from "@Core/Product/domain/ValueObjects/Name"
import { Description } from "@Core/Product/domain/ValueObjects/Description"
import { Price } from "@Core/Product/domain/ValueObjects/Price"
import { Stock } from "@Core/Product/domain/ValueObjects/Stock"
import { Category } from "@Core/Product/domain/ValueObjects/Category"
import { Product } from "@Core/Product/domain/Product"
import { StripeProductId } from "@Core/Product/domain/ValueObjects/StripeProductId"
import { StripePriceId } from "@Core/Product/domain/ValueObjects/StripePriceId"
import { ProductRepository } from "@Core/Product/domain/ProductRepository"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"

export class Creator {
  constructor(
    private readonly repository: ProductRepository,
    private readonly stripeProductCreator: StripeProductCreator,
  ) {}

  async run(
    id: Id,
    name: Name,
    description: Description,
    price: Price,
    stock: Stock,
    category: Category,
  ): Promise<void> {
    const { stripeProductId, stripePriceId } =
      await this.stripeProductCreator.run(
        name.valueOf(),
        description.valueOf(),
        price.valueOf(),
      )

    const product = new Product(
      id,
      name,
      description,
      price,
      stock,
      category,
      new StripeProductId(stripeProductId),
      new StripePriceId(stripePriceId),
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
    )

    await this.repository.persist(product)
  }
}
