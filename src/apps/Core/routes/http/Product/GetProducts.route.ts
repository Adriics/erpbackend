import { GetProductsGetController } from "@Apps/Core/controllers/http/Product/GetProductsGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetProductsGetController>(
    "Apps.Core.Controllers.GetProductsGetController",
  )
  router.get("/v1/products", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
