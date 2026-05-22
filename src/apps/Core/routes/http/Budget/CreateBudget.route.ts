import { CreateBudgetPostController } from "@Apps/Core/controllers/http/Budget/CreateBudgetPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { requireAuth } from "@Shared/infrastructure/middlewares/requireAuth"
import { requireRole } from "@Shared/infrastructure/middlewares/requireRole"
import { Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<CreateBudgetPostController>(
    "Apps.Core.Controllers.CreateBudgetPostController",
  )

  router.post(
    "/v1/budgets",
    requireAuth,
    requireRole("WORKER"),
    (req, res) => controller.run(req, res),
  )
}
