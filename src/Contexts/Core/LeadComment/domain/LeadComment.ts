import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Id } from "./ValueObjects/Id"
import { Id as LeadId } from "@Core/Lead/domain/ValueObjects/Id"
import { Id as UserId } from "@Core/User/domain/ValueObjects/Id"
import { Content } from "./ValueObjects/Content"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"

export class LeadComment extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly leadId: LeadId,
    readonly userId: UserId,
    readonly content: Content,
    readonly createdAt: CreatedAt,
  ) {
    super()
  }

  static create(
    id: Id,
    leadId: LeadId,
    userId: UserId,
    content: Content,
  ): LeadComment {
    return new LeadComment(
      id,
      leadId,
      userId,
      content,
      new CreatedAt(new Date()),
    )
  }
}
