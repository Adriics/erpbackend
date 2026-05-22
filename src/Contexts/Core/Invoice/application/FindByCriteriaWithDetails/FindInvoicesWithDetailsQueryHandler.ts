import { LeadRepository } from "@Core/Lead/domain/LeadRepository"
import { UserRepository } from "@Core/User/domain/UserRepository"
import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { InvoiceWithDetailsResponse } from "./InvoiceWithDetailsResponse"
import { CriteriaHandler } from "@Shared/domain/Criteria/CriteriaHandler"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { FindInvoicesWithDetailsQuery } from "./FindInvoicesWithDetailsQuery"
import { InvoiceWithDetailsCollectionResponse } from "../InvoiceWithDetailsCollectionResponse"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"

export class FindInvoicesWithDetailsQueryHandler
  extends CriteriaHandler
  implements
  QueryHandler<
    FindInvoicesWithDetailsQuery,
    InvoiceWithDetailsCollectionResponse
  > {
  constructor(
    private readonly invoiceRepository: InvoiceRepository,
    private readonly userRepository: UserRepository,
    private readonly leadRepository: LeadRepository,
  ) {
    super()
  }

  subscribedTo() {
    return FindInvoicesWithDetailsQuery
  }

  async handle(
    query: FindInvoicesWithDetailsQuery,
  ): Promise<InvoiceWithDetailsCollectionResponse> {
    const invoices = await this.invoiceRepository.search(
      this.buildCriteria(query),
    )

    const details = await Promise.all(
      invoices.map(async (invoice) => {
        const lead = await this.leadRepository.find(
          new Id(invoice.leadId.valueOf()),
        )
        const user = await this.userRepository.find(
          new Id(invoice.userId.valueOf()),
        )

        return new InvoiceWithDetailsResponse({
          id: invoice.id.valueOf(),
          budgetId: invoice.budgetId.valueOf(),
          leadName: lead?.name.valueOf() || "Desconocido",
          userName: user?.name.valueOf() || "Desconocido",
          amount: Number(invoice.amount.valueOf()),
          status: invoice.status.valueOf(),
          stripePaymentLink: invoice.stripePaymentLink?.valueOf() ?? "",
          stripeSessionId: invoice.stripeSessionId.valueOf(),
          createdAt: invoice.createdAt.valueOf(),
          updatedAt: invoice.updatedAt.valueOf(),
        })
      }),
    )

    return new InvoiceWithDetailsCollectionResponse(
      details.map((d) => d.response),
    )
  }
}
