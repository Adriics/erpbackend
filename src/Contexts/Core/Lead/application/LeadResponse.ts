import { Lead } from "../domain/Lead"
import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type LeadResponseBody = {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly phone: string
  readonly status: string
  readonly createdAt: Date
  readonly updatedAt: Date
}

export class LeadResponse implements QueryResponse<LeadResponseBody> {
  response: LeadResponseBody

  constructor(lead: Lead) {
    this.response = {
      id: lead.id.valueOf(),
      name: lead.name.valueOf(),
      email: lead.email.valueOf(),
      phone: lead.phone.valueOf(),
      status: lead.status.valueOf(),
      createdAt: lead.createdAt.valueOf(),
      updatedAt: lead.updatedAt.valueOf(),
    }
  }
}
