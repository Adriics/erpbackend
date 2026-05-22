import { QueryBus } from "@Shared/domain/QueryBus/QueryBus";
import { Controller } from "../../@types/Controller";
import { Request, Response } from "express";
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode";
import { FindBudgetByIdQuery } from "@Core/Budget/application/FindById/FindBudgetByIdQuery";
import { BudgetWithDetailsResponse } from "@Core/Budget/application/FindByCriteriaWithDetails/BudgetWithDetailsResponse";

export class GetBudgetController implements Controller {
    constructor(private readonly queryBus: QueryBus) { }

    async run(req: Request, res: Response): Promise<Response> {
        try {
            if (!req.headers.authorization) return res.status(401).send()

            const query = new FindBudgetByIdQuery(req.params.id as string)
            const result = await this.queryBus.ask<BudgetWithDetailsResponse>(query)

            return res.status(200).json(result.response)
        } catch (error) {
            if (error instanceof CannotDecode) return res.status(401).send(error.getMessage())
            return res.status(500).send()
        }
    }
}