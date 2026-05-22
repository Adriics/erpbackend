import { GetLeadCommentsGetController } from "@Apps/Core/controllers/http/LeadComment/GetLeadCommentsGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetLeadCommentsGetController>(
    "Apps.Core.Controllers.GetLeadCommentsGetController",
  )
  router.get("/v1/leads/:id/comments", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
