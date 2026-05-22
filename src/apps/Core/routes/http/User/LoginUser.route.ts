import { LoginUserPostController } from "@Apps/Core/controllers/http/User/LoginUserPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<LoginUserPostController>(
    "Apps.Core.Controllers.LoginUserPostController",
  )
  router.post("/v1/auth/login", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
