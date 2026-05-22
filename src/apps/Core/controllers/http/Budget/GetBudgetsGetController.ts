import { QueryBus } from "@Shared/infrastructure/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { Request, Response } from "express"
import { buildCriteriaFromUri } from "@Shared/infrastructure/Criteria/BuildCriteriaFromUri"
import { FindBudgetsWithDetailsQuery } from "@Core/Budget/application/FindByCriteriaWithDetails/FindBudgetsWithDetailsQuery"
import { BudgetWithDetailsCollectionResponse } from "@Core/Budget/application/BudgetWithDetailsCollectionResponse"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

type ResponseBody = {
  readonly id: string
  readonly leadName: string
  readonly userName: string
  readonly subtotal: number
  readonly tax: number
  readonly total: number
  readonly status: string
  readonly createdAt: Date
}

export class GetBudgetsGetController implements Controller {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly tokenDecoder: TokenDecoder,
  ) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      this.tokenDecoder.run(req.headers.authorization)

      const criteria = buildCriteriaFromUri(req.query.criteria as string)

      const query = new FindBudgetsWithDetailsQuery(
        criteria.filters,
        criteria.inFilters,
        criteria.orderBy,
        criteria.orderType,
        criteria.limit,
        criteria.offset,
      )

      const budgets =
        await this.queryBus.ask<BudgetWithDetailsCollectionResponse>(query)

      return res.status(200).json(this.buildResponse(budgets))
    } catch (error) {
      console.log(error)
      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())

      return res.status(500).send()
    }
  }

  private buildResponse(
    budgets: BudgetWithDetailsCollectionResponse,
  ): ResponseBody[] {
    return budgets.response.map((x) => ({
      id: x.id,
      leadName: x.leadName,
      userName: x.userName,
      subtotal: x.subtotal,
      tax: x.tax,
      total: x.total,
      status: x.status,
      createdAt: x.createdAt,
    }))
  }
}
