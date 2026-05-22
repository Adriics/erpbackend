import { GetLeadsController } from "@Apps/Core/controllers/http/Lead/GetLeadsController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetLeadsController>(
    "Apps.Core.Controllers.GetLeadsController",
  )
  router.get("/v1/leads", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
