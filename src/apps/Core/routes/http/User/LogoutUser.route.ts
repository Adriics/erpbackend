import { LogoutUserPostController } from "@Apps/Core/controllers/http/User/LogoutUserPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<LogoutUserPostController>(
    "Apps.Core.Controllers.LogoutUserPostController",
  )
  router.post("/v1/auth/logout", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
