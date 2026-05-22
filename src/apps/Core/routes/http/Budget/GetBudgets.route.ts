import { GetBudgetsGetController } from "@Apps/Core/controllers/http/Budget/GetBudgetsGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetBudgetsGetController>(
    "Apps.Core.Controllers.GetBudgetsGetController",
  )
  router.get("/v1/budgets", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
