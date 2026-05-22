import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { Product } from "../domain/StripeProduct"

export class TypeOrmStripeProductRepository extends TypeOrmRepository<S> {
  protected get entitySchema() {
    return ProductSchema
  }
}
