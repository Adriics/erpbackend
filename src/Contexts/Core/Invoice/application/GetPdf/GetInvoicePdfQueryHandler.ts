import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { GetInvoicePdfQuery } from "./GetInvoicePdfQuery"
import { InvoicePdfResponse } from "./InvoicePdfResponse"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"
import { LeadRepository } from "@Core/Lead/domain/LeadRepository"
import { BudgetItemRepository } from "@Core/BudgetItem/domain/BudgetItemRepository"
import { ProductRepository } from "@Core/Product/domain/ProductRepository"
import { Id as InvoiceId } from "@Core/Invoice/domain/ValueObjects/Id"
import { Id as LeadId } from "@Core/Lead/domain/ValueObjects/Id"
import { Id as BudgetItemId } from "@Core/BudgetItem/domain/ValueObjects/Id"
import { Id as ProductId } from "@Core/Product/domain/ValueObjects/Id"

export class GetInvoicePdfQueryHandler implements QueryHandler<
  GetInvoicePdfQuery,
  InvoicePdfResponse
> {
  constructor(
    private readonly invoiceRepository: InvoiceRepository,
    private readonly leadRepository: LeadRepository,
    private readonly budgetItemRepository: BudgetItemRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  subscribedTo() {
    return GetInvoicePdfQuery
  }

  async handle(query: GetInvoicePdfQuery): Promise<InvoicePdfResponse> {
    const invoice = await this.invoiceRepository.find(
      new InvoiceId(query.invoiceId),
    )
    if (!invoice) throw new Error(`Invoice ${query.invoiceId} not found`)

    const lead = await this.leadRepository.find(
      new LeadId(invoice.leadId.valueOf()),
    )
    if (!lead) throw new Error(`Lead ${invoice.leadId.valueOf()} not found`)

    const budgetItems = await this.budgetItemRepository.findByBudgetId(
      new BudgetItemId(invoice.budgetId.valueOf()),
    )

    const items = await Promise.all(
      budgetItems.map(async (item) => {
        const product = await this.productRepository.find(
          new ProductId(item.productId.valueOf()),
        )
        return {
          productName: product?.name.valueOf() ?? "Unknown",
          quantity: item.quantity.valueOf(),
          unitPrice: Number(item.unitPrice.valueOf()),
          total: item.quantity.valueOf() * Number(item.unitPrice.valueOf()),
        }
      }),
    )

    const subtotal = items.reduce((acc, item) => acc + item.total, 0)
    const tax = subtotal * 0.21
    const total = subtotal + tax

    return new InvoicePdfResponse({
      invoice: {
        id: invoice.id.valueOf(),
        amount: Number(invoice.amount.valueOf()),
        subtotal,
        tax,
        status: invoice.status.valueOf(),
        createdAt: invoice.createdAt.valueOf(),
        stripePaymentLink: invoice.stripePaymentLink?.valueOf() ?? null,
      },
      lead: {
        name: lead.name.valueOf(),
        email: lead.email.valueOf(),
        phone: lead.phone.valueOf(),
      },
      items,
    })
  }
}
