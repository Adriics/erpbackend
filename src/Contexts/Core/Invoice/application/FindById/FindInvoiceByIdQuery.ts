import { Query } from "@Shared/domain/QueryBus/Query"

export class FindInvoiceByIdQuery implements Query {
  constructor(readonly id: string) { }
}
