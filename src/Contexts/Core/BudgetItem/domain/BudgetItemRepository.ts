import { BudgetItem } from "./BudgetItem"
import { Id } from "./ValueObjects/Id"

export interface BudgetItemRepository {
  persist(item: BudgetItem): Promise<void>
  findByBudgetId(budgetId: Id): Promise<Array<BudgetItem>>
}
