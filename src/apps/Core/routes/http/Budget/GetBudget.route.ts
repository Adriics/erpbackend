import { GetBudgetController } from "@Apps/Core/controllers/http/Budget/GetBudgetController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
    const controller = DI.getInstance().resolve<GetBudgetController>(
        "Apps.Core.Controllers.GetBudgetController",
    )
    router.get("/v1/budgets/:id", (req: Request, res: Response) =>
        controller.run(req, res),
    )
}
