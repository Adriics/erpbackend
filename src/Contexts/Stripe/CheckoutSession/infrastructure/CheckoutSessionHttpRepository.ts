import { StripeHttpRepository } from "../../Shared/persistence/StripeHttpRepository"
import { CheckoutSessionRepository } from "../domain/CheckoutSessionRepository"

export class CheckoutSessionHttpRepository
  extends StripeHttpRepository
  implements CheckoutSessionRepository {
  async createCheckoutSession(
    amount: number,
    successUrl: string,
    cancelUrl: string,
    invoiceId: string
  ): Promise<{ url: string; sessionId: string }> {
    const session = await this.client.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: { name: "Presupuesto" },
            unit_amount: Math.round(amount * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        invoiceId
      }
    })
    return { url: session.url as string, sessionId: session.id }
  }
}
