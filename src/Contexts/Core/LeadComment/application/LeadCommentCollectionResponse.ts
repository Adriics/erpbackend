import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { LeadComment } from "../domain/LeadComment"
import {
  LeadCommentResponse,
  LeadCommentResponseBody,
} from "./LeadCommentResponse"

export class LeadCommentCollectionResponse implements QueryResponse<
  Array<LeadCommentResponseBody>
> {
  response: Array<LeadCommentResponseBody>

  constructor(leadComments: Array<LeadComment>) {
    this.response = (leadComments ?? []).map(
      (x) => new LeadCommentResponse(x).response,
    )
  }
}
