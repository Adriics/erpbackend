import { ChangeBudgetStatusPatchController } from "@Apps/Core/controllers/http/Budget/ChangeBudgetStatusPatchController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller =
    DI.getInstance().resolve<ChangeBudgetStatusPatchController>(
      "Apps.Core.Controllers.ChangeBudgetStatusPatchController",
    )
  router.patch("/v1/budgets/:id/status", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
