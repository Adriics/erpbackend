import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { InvoiceWithDetailsResponseBody } from "./FindByCriteriaWithDetails/InvoiceWithDetailsResponse";

export class InvoiceWithDetailsCollectionResponse implements QueryResponse<
  Array<InvoiceWithDetailsResponseBody>
> {
  constructor(readonly response: Array<InvoiceWithDetailsResponseBody>) { }
}
