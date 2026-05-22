import { Query } from "@Shared/domain/QueryBus/Query"

export class FindInvoiceByIdWithDetailsQuery implements Query {
    constructor(readonly id: string) { }
}