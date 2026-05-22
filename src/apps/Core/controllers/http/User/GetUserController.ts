import { QueryBus } from "@Shared/infrastructure/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { Request, Response } from "express"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { FindUserByIdQuery } from "@Core/User/application/FindById/FindUserByIdQuery"
import { UserResponse } from "@Core/User/application/UserResponse"

export class GetUserController implements Controller {
    constructor(
        private readonly queryBus: QueryBus,
        private readonly tokenDecoder: TokenDecoder,
    ) { }

    async run(req: Request, res: Response): Promise<Response> {
        try {
            if (!req.headers.authorization) return res.status(401).send()

            this.tokenDecoder.run(req.headers.authorization)

            const query = new FindUserByIdQuery(req.params.id as string)
            const result = await this.queryBus.ask<UserResponse>(query)

            return res.status(200).json(result.response)
        } catch (error) {
            if (error instanceof CannotDecode)
                return res.status(401).send(error.getMessage())

            return res.status(500).send()
        }
    }
}