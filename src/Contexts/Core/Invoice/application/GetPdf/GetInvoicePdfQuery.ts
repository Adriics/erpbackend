import { Query } from "@Shared/domain/QueryBus/Query"

export class GetInvoicePdfQuery implements Query {
  constructor(readonly invoiceId: string) {}
}
