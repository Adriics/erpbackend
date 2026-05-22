import { GetInvoiceController } from "@Apps/Core/controllers/http/Invoice/GetInvoiceController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
    const controller = DI.getInstance().resolve<GetInvoiceController>(
        "Apps.Core.Controllers.GetInvoiceController",
    )
    router.get("/v1/invoices/:id", (req: Request, res: Response) =>
        controller.run(req, res),
    )
}
