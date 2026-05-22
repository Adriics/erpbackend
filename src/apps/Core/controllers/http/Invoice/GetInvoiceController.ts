import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import { Request, Response } from "express"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { InvoiceWithDetailsResponse } from "@Core/Invoice/application/FindByCriteriaWithDetails/InvoiceWithDetailsResponse"
import { FindInvoiceByIdWithDetailsQuery } from "@Core/Invoice/application/FindByIdWithDetails/FindInvoiceByIdWithDetailsQuery"

export class GetInvoiceController implements Controller {
  constructor(private readonly queryBus: QueryBus) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      const query = new FindInvoiceByIdWithDetailsQuery(req.params.id as string)
      const result = await this.queryBus.ask<InvoiceWithDetailsResponse>(query)

      return res.status(200).json(result.response)
    } catch (error) {
      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())

      return res.status(500).send()
    }
  }
}
