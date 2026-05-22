import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { Query } from "@Shared/domain/QueryBus/Query"
import { FindInvoiceByIdQuery } from "./FindInvoiceByIdQuery"
import { FinderById } from "./FinderById"
import { Id } from "@Core/Invoice/domain/ValueObjects/Id"
import { InvoiceResponse } from "../InvoiceResponse"
import { InvoiceNotFound } from "@Core/Invoice/domain/Errors/InvoiceNotFound"

export class FindInvoiceByIdQueryHandler implements QueryHandler<
  FindInvoiceByIdQuery,
  InvoiceResponse
> {
  constructor(private readonly finder: FinderById) { }

  subscribedTo(): Query {
    return FindInvoiceByIdQuery
  }

  async handle(query: FindInvoiceByIdQuery): Promise<InvoiceResponse> {
    const invoice = await this.finder.find(new Id(query.id))

    if (!invoice) throw new InvoiceNotFound(query.id)

    return new InvoiceResponse(invoice)
  }
}
