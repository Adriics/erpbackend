import { InvoiceNotFound } from "@Core/Invoice/domain/Errors/InvoiceNotFound"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"
import { Id } from "@Core/Invoice/domain/ValueObjects/Id"
import { InvoiceStatus } from "@Core/Invoice/domain/ValueObjects/InvoiceStatus"
import { EventBus } from "@Shared/domain/EventBus/EventBus"

export class StatusUpdater {
  constructor(private readonly repository: InvoiceRepository,
    private readonly eventBus: EventBus
  ) { }

  async run(invoiceId: string): Promise<void> {
    const invoice = await this.repository.find(new Id(invoiceId))

    if (!invoice) throw new InvoiceNotFound("Invoice not found in statusUpdater")

    const updatedInvoice = invoice.markAsPaid()

    await this.repository.persist(updatedInvoice)

    await this.eventBus.publish(updatedInvoice.pullDomainEvents())
  }
}
