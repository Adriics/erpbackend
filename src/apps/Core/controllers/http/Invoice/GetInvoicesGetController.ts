import { QueryBus } from "@Shared/infrastructure/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { Request, Response } from "express"
import { buildCriteriaFromUri } from "@Shared/infrastructure/Criteria/BuildCriteriaFromUri"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { InvoiceWithDetailsCollectionResponse } from "@Core/Invoice/application/InvoiceWithDetailsCollectionResponse"
import { FindInvoicesWithDetailsQuery } from "@Core/Invoice/application/FindByCriteriaWithDetails/FindInvoicesWithDetailsQuery"

type ResponseBody = {
  readonly id: string
  readonly budgetId: string | undefined
  readonly leadName: string | undefined
  readonly userName: string
  readonly amount: number
  readonly status: string
  readonly stripePaymentLink: string | null
  readonly stripeSessionId: string | null
  readonly createdAt: Date
}

export class GetInvoicesGetController implements Controller {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly tokenDecoder: TokenDecoder,
  ) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      this.tokenDecoder.run(req.headers.authorization)

      const criteria = buildCriteriaFromUri(req.query.criteria as string)

      const query = new FindInvoicesWithDetailsQuery(
        criteria.filters,
        criteria.inFilters,
        criteria.orderBy,
        criteria.orderType,
        criteria.limit,
        criteria.offset,
      )

      const invoices =
        await this.queryBus.ask<InvoiceWithDetailsCollectionResponse>(query)

      return res.status(200).json(this.buildResponse(invoices))
    } catch (error) {
      if (error instanceof CannotDecode) return res.status(401).send()

      return res.status(500).send()
    }
  }

  private buildResponse(
    invoices: InvoiceWithDetailsCollectionResponse,
  ): ResponseBody[] {
    return invoices.response.map((x) => ({
      id: x.id,
      budgetId: x.budgetId,
      leadName: x.leadName,
      userName: x.userName,
      amount: x.amount,
      status: x.status,
      stripePaymentLink: x.stripePaymentLink,
      stripeSessionId: x.stripeSessionId,
      createdAt: x.createdAt,
    }))
  }
}
