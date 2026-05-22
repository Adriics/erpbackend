import { UpdateLeadStatusPatchController } from "@Apps/Core/controllers/http/Lead/UpdateLeadStatusPatchController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<UpdateLeadStatusPatchController>(
    "Apps.Core.Controllers.UpdateLeadStatusPatchController",
  )
  router.patch("/v1/leads/:id/status", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
