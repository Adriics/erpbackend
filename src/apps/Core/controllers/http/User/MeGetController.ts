import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { FindUserByIdQuery } from "@Core/User/application/FindById/FindUserByIdQuery"
import { UserResponse } from "@Core/User/application/UserResponse"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

export class MeGetController implements Controller {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly tokenDecoder: TokenDecoder,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      const tokenData = this.tokenDecoder.run(req.headers.authorization)

      const result = await this.queryBus.ask<UserResponse>(
        new FindUserByIdQuery(tokenData.id),
      )

      return res.status(200).json(result.response)
    } catch (e) {
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
      return res.status(500).send()
    }
  }
}
