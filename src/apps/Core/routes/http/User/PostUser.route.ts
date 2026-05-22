import { RegisterUserPostController } from "@Apps/Core/controllers/http/User/RegisterUserPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { requireAuth } from "@Shared/infrastructure/middlewares/requireAuth"
import { requireRole } from "@Shared/infrastructure/middlewares/requireRole"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<RegisterUserPostController>(
    "Apps.Core.Controllers.RegisterUserPostController",
  )

  router.post(
    "/v1/users",
    requireAuth,
    requireRole("ADMIN"),
    (req, res) => controller.run(req, res),
  )
}
