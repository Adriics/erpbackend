import { CreateLeadCommentPostController } from "@Apps/Core/controllers/http/LeadComment/CreateLeadCommentPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<CreateLeadCommentPostController>(
    "Apps.Core.Controllers.CreateLeadCommentPostController",
  )
  router.post("/v1/leads/:leadId/comments", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
