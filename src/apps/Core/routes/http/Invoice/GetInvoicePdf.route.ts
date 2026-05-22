import { GetInvoicePdfGetController } from "@Apps/Core/controllers/http/Invoice/GetInvoicePdfGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetInvoicePdfGetController>(
    "Apps.Core.Controllers.GetInvoicePdfGetController",
  )
  router.get("/v1/invoices/:id/pdf", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
