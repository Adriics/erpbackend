import { CreateProductPostController } from "@Apps/Core/controllers/http/Product/CreateProductPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<CreateProductPostController>(
    "Apps.Core.Controllers.CreateProductPostController",
  )
  router.post("/v1/products/:id", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
