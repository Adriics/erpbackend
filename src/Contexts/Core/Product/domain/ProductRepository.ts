import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Product } from "./Product"
import { Id } from "./ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export interface ProductRepository {
  persist(product: any): Promise<void>
  search(criteria: Criteria): Promise<Array<Product>>
  find(id: Id): Promise<Nullable<Product>>
}
