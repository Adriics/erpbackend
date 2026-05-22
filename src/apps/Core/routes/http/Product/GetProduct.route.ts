import { GetProductController } from "@Apps/Core/controllers/http/Product/GetProductController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
    const controller = DI.getInstance().resolve<GetProductController>(
        "Apps.Core.Controllers.GetProductController",
    )
    router.get("/v1/products/:id", (req: Request, res: Response) =>
        controller.run(req, res),
    )
}
