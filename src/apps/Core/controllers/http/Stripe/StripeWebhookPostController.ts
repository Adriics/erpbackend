import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { CommandBus } from "@Shared/infrastructure/CommandBus/CommandBus"
import Stripe from "stripe"
import { UpdateInvoiceStatusCommand } from "@Core/Invoice/application/UpdateStatus/UpdateInvoiceStatusCommand"

export class StripeWebhookPostController implements Controller {
  private readonly stripe: InstanceType<typeof Stripe>

  constructor(private readonly commandBus: CommandBus) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string)
  }

  async run(req: Request, res: Response): Promise<Response> {
    const sig = req.headers["stripe-signature"] as string
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string

    try {
      const event = this.stripe.webhooks.constructEvent(
        req.body,
        sig,
        webhookSecret,
      )

      if (event.type === "checkout.session.completed") {

        const session = event.data.object as any

        const invoiceId = session.metadata?.invoiceId

        console.log("INVOICE ID:", invoiceId)

        if (invoiceId) {
          await this.commandBus.dispatch(
            new UpdateInvoiceStatusCommand(invoiceId),
          )
        }
      }

      return res.status(200).send()
    } catch (e) {
      console.log(e)
      return res.status(400).send(`Webhook error: ${e}`)
    }
  }
}