import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { InvoiceResponse, InvoiceResponseBody } from "./InvoiceResponse"
import { Invoice } from "../domain/Invoice"

export class InvoiceCollectionResponse implements QueryResponse<
  Array<InvoiceResponseBody>
> {
  response: Array<InvoiceResponseBody>

  constructor(invoice: Array<Invoice>) {
    this.response = invoice.map((x) => new InvoiceResponse(x).response)
  }
}
