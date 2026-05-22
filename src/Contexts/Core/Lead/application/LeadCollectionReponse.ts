import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { LeadResponse } from "./LeadResponse"
import { LeadResponseBody } from "./LeadResponse"
import { Lead } from "../domain/Lead"

export class LeadCollectionResponse implements QueryResponse<
  Array<LeadResponseBody>
> {
  response: Array<LeadResponseBody>

  constructor(lead: Array<Lead>) {
    this.response = (lead ?? []).map((x) => new LeadResponse(x).response)
  }
}
