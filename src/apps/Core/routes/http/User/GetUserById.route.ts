import { GetUserController } from "@Apps/Core/controllers/http/User/GetUserController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
    const controller = DI.getInstance().resolve<GetUserController>(
        "Apps.Core.Controllers.GetUserController",
    )
    router.get("/v1/users/:id", (req: Request, res: Response) =>
        controller.run(req, res),
    )
}
