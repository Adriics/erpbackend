import { GetUsersGetController } from "@Apps/Core/controllers/http/User/GetUsersGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { requireAuth } from "@Shared/infrastructure/middlewares/requireAuth"
import { requireRole } from "@Shared/infrastructure/middlewares/requireRole"
import { Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<GetUsersGetController>(
    "Apps.Core.Controllers.GetUsersGetController",
  )


  router.get(
    "/v1/users",
    requireAuth,
    requireRole("ADMIN"),
    controller.run
  )
}
