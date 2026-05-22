import { QueryBus } from "@Shared/domain/QueryBus/QueryBus";
import { Controller } from "../../@types/Controller";
import { Request, Response } from "express";
import { FindProductByIdQuery } from "@Core/Product/application/FindById/FindProductByIdQuery";
import { ProductResponse } from "@Core/Product/application/ProductResponse";
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode";


export class GetProductController implements Controller {
    constructor(private readonly queryBus: QueryBus) { }

    async run(req: Request, res: Response): Promise<Response> {

        try {
            if (!req.headers.authorization) return res.status(401).send()

            const query = new FindProductByIdQuery(req.params.id as string)
            const result = await this.queryBus.ask<ProductResponse>(query)

            return res.status(200).json(result.response)
        } catch (error) {
            if (error instanceof CannotDecode) return res.status(401).send(error.getMessage())

            return res.status(500).send()
        }
    }
}