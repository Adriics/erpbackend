import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler";
import { LeadRepository } from "@Core/Lead/domain/LeadRepository";
import { UserRepository } from "@Core/User/domain/UserRepository";
import { Query } from "@Shared/domain/QueryBus/Query";
import { Id as InvoiceId } from "@Core/Invoice/domain/ValueObjects/Id";
import { Id as LeadId } from "@Core/Lead/domain/ValueObjects/Id";
import { Id as UserId } from "@Core/User/domain/ValueObjects/Id";
import { InvoiceNotFound } from "@Core/Invoice/domain/Errors/InvoiceNotFound";
import { InvoiceWithDetailsResponse } from "../FindByCriteriaWithDetails/InvoiceWithDetailsResponse";
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository";
import { FindInvoiceByIdWithDetailsQuery } from "./FindInvoiceByIdWithDetailsQuery";


export class FindInvoiceByIdWithDetailsQueryHandler
    implements QueryHandler<FindInvoiceByIdWithDetailsQuery, InvoiceWithDetailsResponse> {
    constructor(
        private readonly invoiceRepository: InvoiceRepository,
        private readonly leadRepository: LeadRepository,
        private readonly userRepository: UserRepository
    ) { }

    subscribedTo(): Query {
        return FindInvoiceByIdWithDetailsQuery
    }

    async handle(query: FindInvoiceByIdWithDetailsQuery) {
        const invoice = await this.invoiceRepository.find(new InvoiceId(query.id))

        if (!invoice) throw new InvoiceNotFound(query.id)

        const lead = await this.leadRepository.find(new LeadId(invoice.leadId.valueOf()))
        const user = await this.userRepository.find(new UserId(invoice.userId.valueOf()))

        return new InvoiceWithDetailsResponse({
            id: invoice.id.valueOf(),
            budgetId: invoice.budgetId.valueOf(),
            leadName: lead?.name.valueOf() ?? "Desconocido",
            userName: user?.name.valueOf() ?? "Desconocido",
            amount: Number(invoice.amount.valueOf()),
            status: invoice.status.valueOf(),
            stripePaymentLink: invoice.stripePaymentLink?.valueOf() ?? "",
            stripeSessionId: invoice.stripeSessionId.valueOf(),
            createdAt: invoice.createdAt.valueOf(),
            updatedAt: invoice.updatedAt.valueOf(),
        })
    }
}