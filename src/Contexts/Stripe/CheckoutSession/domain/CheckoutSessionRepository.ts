export interface CheckoutSessionRepository {
  createCheckoutSession(
    amount: number,
    successUrl: string,
    cancelUrl: string,
    invoiceId: string
  ): Promise<{ url: string; sessionId: string }>
}
