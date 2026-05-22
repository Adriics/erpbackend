import { QueryBus } from "@Shared/infrastructure/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { Request, Response } from "express"
import { buildCriteriaFromUri } from "@Shared/infrastructure/Criteria/BuildCriteriaFromUri"
import { FindUsersByCriteriaQuery } from "@Core/User/application/FindByCriteria/FindUsersByCriteriaQuery"
import { UserCollectionResponse } from "@Core/User/application/UserCollectionResponse"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

type ResponseBody = {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly phone: string
}
export class GetUsersGetController implements Controller {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly tokenDecoder: TokenDecoder,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      this.tokenDecoder.run(req.headers.authorization)

      const criteria = buildCriteriaFromUri(req.query.criteria as string)

      const query = new FindUsersByCriteriaQuery(
        criteria.filters,
        criteria.inFilters,
        criteria.orderBy,
        criteria.orderType,
        criteria.limit,
        criteria.offset,
      )

      const users = await this.queryBus.ask<UserCollectionResponse>(query)

      return res.status(200).json(this.buildResponse(users))
    } catch (error) {
      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())

      return res.status(500).send()
    }
  }

  private buildResponse(users: UserCollectionResponse): ResponseBody[] {
    return users.response.map((x) => ({
      id: x.id,
      name: x.name,
      email: x.email,
      phone: x.phone,
    }))
  }
}
