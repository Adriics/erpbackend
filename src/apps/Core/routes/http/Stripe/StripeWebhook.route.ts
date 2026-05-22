import { StripeWebhookPostController } from "@Apps/Core/controllers/http/Stripe/StripeWebhookPostController"
import DI from "@Apps/Core/dependencyInjection/DI"
import { Request, Response, Router } from "express"

export const register = (router: Router) => {
  const controller = DI.getInstance().resolve<StripeWebhookPostController>(
    "Apps.Core.Controllers.StripeWebhookPostController",
  )
  router.post("/v1/webhooks/stripe", (req: Request, res: Response) =>
    controller.run(req, res),
  )
}
