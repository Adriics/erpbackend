import { Nullable } from "@Shared/domain/Nullable"
import { Id } from "./ValueObjects/Id"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Lead } from "./Lead"

export interface LeadRepository {
  find(id: Id): Promise<Nullable<Lead>>
  search(criteria: Criteria): Promise<Array<Lead>>
  persist(lead: Lead): Promise<void>
}
