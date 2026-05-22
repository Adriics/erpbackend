import { GetInvoicesGetController } from "@Apps/Core/controllers/http/Invoice/GetInvoicesGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetInvoicesGetController>(
    "Apps.Core.Controllers.GetInvoicesGetController",
  )
  router.get("/v1/invoices", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
