import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { buildCriteriaFromUri } from "@Shared/infrastructure/Criteria/BuildCriteriaFromUri"
import { ProductCollectionResponse } from "@Core/Product/application/ProductCollectionResponse"
import { FindProductsByCriteriaQuery } from "@Core/Product/application/FindByCriteria/FindProductsByCriteriaQuery"

type ResponseBody = {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly price: number
  readonly stock: number
  readonly category: string
  readonly createdAt: Date
  readonly updatedAt: Date
}

export class GetProductsGetController implements Controller {
  constructor(private readonly queryBus: QueryBus) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      const criteria = buildCriteriaFromUri(req.query.criteria as string)

      const query = new FindProductsByCriteriaQuery(
        criteria.filters,
        criteria.inFilters,
        criteria.orderBy,
        criteria.orderType,
        criteria.limit,
        criteria.offset,
      )

      const products = await this.queryBus.ask<ProductCollectionResponse>(query)

      return res.status(200).json(this.buildResponse(products))
    } catch (e) {
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
      return res.status(500).send()
    }
  }

  private buildResponse(products: ProductCollectionResponse): ResponseBody[] {
    return products.response.map((x) => ({
      id: x.id,
      name: x.name,
      description: x.description,
      price: x.price,
      stock: x.stock,
      category: x.category,
      createdAt: x.createdAt,
      updatedAt: x.updatedAt,
    }))
  }
}
