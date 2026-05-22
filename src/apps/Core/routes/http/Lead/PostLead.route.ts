import { RegisterLeadPostController } from "@Apps/Core/controllers/http/Lead/RegisterLeadPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { requireAuth } from "@Shared/infrastructure/middlewares/requireAuth"
import { requireRole } from "@Shared/infrastructure/middlewares/requireRole"
import { Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<RegisterLeadPostController>(
    "Apps.Core.Controllers.RegisterLeadPostController",
  )

  router.post(
    "/v1/leads",
    requireAuth,
    requireRole("WORKER"),
    (req, res) => controller.run(req, res),
  )
}
