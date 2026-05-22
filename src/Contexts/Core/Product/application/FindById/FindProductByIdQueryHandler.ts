import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { Query } from "@Shared/domain/QueryBus/Query"
import { FindProductByIdQuery } from "./FindProductByIdQuery"
import { FinderById } from "./FinderById"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { ProductResponse } from "../ProductResponse"
import { ProductNotFound } from "@Core/Product/domain/Errors/ProductNotFound"

export class FindProductByIdQueryHandler implements QueryHandler<
  FindProductByIdQuery,
  ProductResponse
> {
  constructor(private readonly finder: FinderById) { }

  subscribedTo(): Query {
    return FindProductByIdQuery
  }

  async handle(query: FindProductByIdQuery): Promise<ProductResponse> {
    const product = await this.finder.find(new Id(query.id))

    if (!product) throw new ProductNotFound(new Id(query.id))

    return new ProductResponse(product)
  }
}
