import { LeadComment } from "@Core/LeadComment/domain/LeadComment"
import { LeadCommentRepository } from "@Core/LeadComment/domain/LeadCommentRepository"
import { Criteria } from "@Shared/domain/Criteria/Criteria"

export class FinderByCriteria {
  constructor(private readonly repository: LeadCommentRepository) {}

  async find(criteria: Criteria): Promise<Array<LeadComment>> {
    const results = await this.repository.search(criteria)
    return results
  }
}
