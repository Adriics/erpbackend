import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Id } from "./ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"
import { Budget } from "./Budget"

export interface BudgetRepository {
  persist(budget: any): Promise<void>
  search(criteria: Criteria): Promise<Array<Budget>>
  find(id: Id): Promise<Nullable<Budget>>
}
