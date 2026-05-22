import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { Query } from "@Shared/domain/QueryBus/Query"
import { FinderById } from "./FinderById"
import { Id } from "@Core/Lead/domain/ValueObjects/Id"
import { LeadResponse } from "../LeadResponse"
import { FindLeadByIdQuery } from "./FindLeadByIdQuery"
import { LeadNotFound } from "@Core/Lead/domain/Errors/LeadNotFound"

export class FindLeadByIdQueryHandler implements QueryHandler<
  FindLeadByIdQuery,
  LeadResponse
> {
  constructor(private readonly finder: FinderById) {}

  subscribedTo(): Query {
    return FindLeadByIdQuery
  }

  async handle(query: FindLeadByIdQuery): Promise<LeadResponse> {
    const lead = await this.finder.find(new Id(query.id))

    if (!lead) throw new LeadNotFound(new Id(query.id))

    return new LeadResponse(lead)
  }
}
