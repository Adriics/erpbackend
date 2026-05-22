import { MeGetController } from "@Apps/Core/controllers/http/User/MeGetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<MeGetController>(
    "Apps.Core.Controllers.MeGetController",
  )
  router.get("/v1/auth/me", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
