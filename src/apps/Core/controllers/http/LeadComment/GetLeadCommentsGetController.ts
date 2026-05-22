import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { buildCriteriaFromUri } from "@Shared/infrastructure/Criteria/BuildCriteriaFromUri"
import { FindLeadCommentsByCriteriaQuery } from "@Core/LeadComment/application/FindByCriteria/FindLeadCommentsByCriteriaQuery"
import { LeadCommentCollectionResponse } from "@Core/LeadComment/application/LeadCommentCollectionResponse"

type ResponseBody = {
  readonly id: string
  readonly leadId: string
  readonly userId: string
  readonly content: string
  readonly createdAt: Date
}

export class GetLeadCommentsGetController implements Controller {
  constructor(private readonly queryBus: QueryBus) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization)
        return res.status(401).send("Unauthorized")

      const leadId = req.params.id
      const criteria = buildCriteriaFromUri(req.query.criteria as string)

      const leadIdFilter = new Map<string, string | number | null>()
      leadIdFilter.set("field", "leadId")
      leadIdFilter.set("operator", "=")
      leadIdFilter.set("value", leadId as string)

      const query = new FindLeadCommentsByCriteriaQuery(
        [...(criteria.filters ?? []), leadIdFilter],
        criteria.inFilters,
        criteria.orderBy,
        criteria.orderType,
        criteria.limit,
        criteria.offset,
      )

      const comments =
        await this.queryBus.ask<LeadCommentCollectionResponse>(query)

      return res.status(200).json(this.buildResponse(comments))
    } catch (e) {
      console.log(e)
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())

      return res.status(500).send()
    }
  }

  private buildResponse(
    comments: LeadCommentCollectionResponse,
  ): ResponseBody[] {
    return comments.response.map((x) => ({
      id: x.id,
      leadId: x.leadId,
      userId: x.userId,
      content: x.content,
      createdAt: x.createdAt,
    }))
  }
}
