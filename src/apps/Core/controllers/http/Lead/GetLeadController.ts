import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { FindLeadByIdQuery } from "@Core/Lead/application/FindById/FindLeadByIdQuery"
import { LeadResponse } from "@Core/Lead/application/LeadResponse"

export class GetLeadController implements Controller {
  constructor(private readonly queryBus: QueryBus) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      const query = new FindLeadByIdQuery(req.params.id as string)
      const result = await this.queryBus.ask<LeadResponse>(query)

      if (!result?.response) {
        return res.status(404).json({ message: "Lead not found" })
      }

      return res.status(200).json(result.response)
    } catch (e) {
      console.log("Error in GetLeadController:", e)
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
      return res.status(500).send()
    }
  }
}
