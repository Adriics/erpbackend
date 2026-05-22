import { Id } from "../../domain/ValueObjects/Id"
import { Content } from "@Core/LeadComment/domain/ValueObjects/Content"
import { LeadComment } from "@Core/LeadComment/domain/LeadComment"
import { CommentAlreadyExistsById } from "@Core/LeadComment/domain/Errors/CommentAlreadyExistsById"
import { LeadCommentRepository } from "@Core/LeadComment/domain/LeadCommentRepository"

export class Creator {
  constructor(private readonly repository: LeadCommentRepository) {}

  async run(id: Id, leadId: Id, userId: Id, content: Content) {
    await this.checkIfLeadExists(id)

    const newComment = LeadComment.create(id, leadId, userId, content)

    await this.repository.persist(newComment)
  }

  private async checkIfLeadExists(id: Id) {
    const existingLeadById = await this.repository.find(id)

    if (existingLeadById) throw new CommentAlreadyExistsById(id)
  }
}
