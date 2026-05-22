import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { buildCriteriaFromUri } from "@Shared/infrastructure/Criteria/BuildCriteriaFromUri"
import { LeadCollectionResponse } from "@Core/Lead/application/LeadCollectionReponse"
import { FindLeadsByCriteriaQuery } from "@Core/Lead/application/FindByCriteria/FindLeadsByCriteriaQuery"

type ResponseBody = {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly phone: string
  readonly status: string
  readonly createdAt: Date
  readonly updatedAt: Date
}

export class GetLeadsController implements Controller {
  constructor(private readonly queryBus: QueryBus) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization)
        return res.status(401).send("Unauthorized")

      const criteria = buildCriteriaFromUri(req.query.criteria as string)

      const query = new FindLeadsByCriteriaQuery(
        criteria.filters,
        criteria.inFilters,
        criteria.orderBy,
        criteria.orderType,
        criteria.limit,
        criteria.offset,
      )

      const users = await this.queryBus.ask<LeadCollectionResponse>(query)

      return res.status(200).json(this.buildResponse(users))
    } catch (e) {
      console.log(e)
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())

      return res.status(500).send()
    }
  }

  private buildResponse(leads: LeadCollectionResponse): ResponseBody[] {
    return leads.response.map((x) => ({
      id: x.id,
      name: x.name,
      email: x.email,
      phone: x.phone,
      status: x.status,
      createdAt: x.createdAt,
      updatedAt: x.updatedAt,
    }))
  }
}
