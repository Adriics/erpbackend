import { Nullable } from "@Shared/domain/Nullable"
import { Id } from "./ValueObjects/Id"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { LeadComment } from "./LeadComment"

export interface LeadCommentRepository {
  find(id: Id): Promise<Nullable<LeadComment>>
  search(criteria: Criteria): Promise<Array<LeadComment>>
  persist(comment: LeadComment): Promise<void>
  findByLeadId(leadId: Id): Promise<Array<LeadComment>>
}
