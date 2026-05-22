import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { LeadComment } from "../domain/LeadComment"

export type LeadCommentResponseBody = {
  readonly id: string
  readonly leadId: string
  readonly userId: string
  readonly content: string
  readonly createdAt: Date
}

export class LeadCommentResponse implements QueryResponse<LeadCommentResponseBody> {
  response: LeadCommentResponseBody

  constructor(leadComment: LeadComment) {
    this.response = {
      id: leadComment.id.valueOf(),
      leadId: leadComment.leadId.valueOf(),
      userId: leadComment.userId.valueOf(),
      content: leadComment.content.valueOf(),
      createdAt: leadComment.createdAt.valueOf(),
    }
  }
}
