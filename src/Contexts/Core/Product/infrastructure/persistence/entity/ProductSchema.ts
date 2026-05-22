import { Product } from "@Core/Product/domain/Product"
import { Category } from "@Core/Product/domain/ValueObjects/Category"
import { Description } from "@Core/Product/domain/ValueObjects/Description"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { Price } from "@Core/Product/domain/ValueObjects/Price"
import { Stock } from "@Core/Product/domain/ValueObjects/Stock"
import { StripePriceId } from "@Core/Product/domain/ValueObjects/StripePriceId"
import { StripeProductId } from "@Core/Product/domain/ValueObjects/StripeProductId"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"

export const ProductSchema = new EntitySchema<Product>({
  name: "Product",
  target: Product,
  tableName: "products",
  columns: {
    id: {
      type: String,
      primary: true,
      transformer: ValueObjectTransformer(Id),
    },
    name: {
      type: String,
      transformer: ValueObjectTransformer(Name),
    },
    description: {
      type: String,
      transformer: ValueObjectTransformer(Description),
    },
    price: {
      type: "decimal",
      precision: 10,
      scale: 2,
      transformer: ValueObjectTransformer(Price),
    },
    stock: {
      type: Number,
      transformer: ValueObjectTransformer(Stock),
    },
    category: {
      type: String,
      transformer: ValueObjectTransformer(Category),
    },
    createdAt: {
      type: Date,
      createDate: true,
      transformer: ValueObjectTransformer(CreatedAt),
    },
    updatedAt: {
      type: Date,
      updateDate: true,
      transformer: ValueObjectTransformer(UpdatedAt),
    },
    stripeProductId: {
      type: String,
      nullable: true,
      transformer: ValueObjectTransformer(StripeProductId),
    },
    stripePriceId: {
      type: String,
      nullable: true,
      transformer: ValueObjectTransformer(StripePriceId),
    },
  },
})
