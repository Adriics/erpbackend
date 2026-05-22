import { QueryBus } from "@Shared/infrastructure/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { PdfGenerator } from "@Shared/infrastructure/PdfGenerator/PdfGenerator"
import { Request, Response } from "express"
import { GetInvoicePdfQuery } from "@Core/Invoice/application/GetPdf/GetInvoicePdfQuery"
import { InvoicePdfResponse } from "@Core/Invoice/application/GetPdf/InvoicePdfResponse"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

export class GetInvoicePdfGetController implements Controller {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly tokenDecoder: TokenDecoder,
    private readonly pdfGenerator: PdfGenerator,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()
      this.tokenDecoder.run(req.headers.authorization)

      const query = new GetInvoicePdfQuery(req.params.id as string)
      const result = await this.queryBus.ask<InvoicePdfResponse>(query)

      const pdf = await this.pdfGenerator.generate(result.response)

      console.log(pdf.length)

      res.setHeader("Content-Type", "application/pdf")
      res.setHeader(
        "Content-Disposition",
        `attachment; filename=invoice-${req.params.id}.pdf`,
      )
      res.send(pdf)
      return res as any
    } catch (e) {
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
      return res.status(500).send()
    }
  }
}
