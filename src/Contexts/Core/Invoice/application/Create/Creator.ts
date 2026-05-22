import { Id } from "@Core/Invoice/domain/ValueObjects/Id"
import { Invoice } from "@Core/Invoice/domain/Invoice"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"
import { InvoiceStatus } from "@Core/Invoice/domain/ValueObjects/InvoiceStatus"
import { StripePaymentLink } from "@Core/Invoice/domain/ValueObjects/StripePaymentLink"
import { Creator as CheckoutSessionCreator } from "../../../../Stripe/CheckoutSession/application/Create/Creator"
import { Amount } from "@Core/Invoice/domain/ValueObjects/Amount"
import { StripeSessionId } from "@Core/Invoice/domain/ValueObjects/StripeSessionId"

export class Creator {
  constructor(
    private readonly invoiceRepository: InvoiceRepository,
    private readonly checkoutSessionCreator: CheckoutSessionCreator,
  ) { }

  async run(
    id: string,
    budgetId: string,
    leadId: string,
    userId: string,
    total: number,
  ): Promise<void> {
    const { url, sessionId } = await this.checkoutSessionCreator.run(
      total,
      id,
    )

    const invoice = Invoice.create(
      new Id(id),
      new Id(budgetId),
      new Id(leadId),
      new Id(userId),
      new Amount(total),
      InvoiceStatus.PENDING,
      new StripePaymentLink(url),
      new StripeSessionId(sessionId),
    )

    console.log("Invoice to persist:", invoice)
    await this.invoiceRepository.persist(invoice)
    console.log("Invoice persisted")
  }
}
