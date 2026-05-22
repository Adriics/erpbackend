import { CheckoutSessionRepository } from "../../domain/CheckoutSessionRepository"

export class Creator {
  constructor(private readonly repository: CheckoutSessionRepository) { }

  async run(amount: number, invoiceId: string): Promise<{ url: string; sessionId: string }> {
    return await this.repository.createCheckoutSession(
      amount,
      process.env.STRIPE_SUCCESS_URL as string,
      process.env.STRIPE_CANCEL_URL as string,
      invoiceId
    )
  }
}
