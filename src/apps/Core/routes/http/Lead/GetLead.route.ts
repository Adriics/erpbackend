import { GetLeadController } from "@Apps/Core/controllers/http/Lead/GetLeadController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetLeadController>(
    "Apps.Core.Controllers.GetLeadController",
  )
  router.get("/v1/leads/:id", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
