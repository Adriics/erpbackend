import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { BudgetResponse, BudgetResponseBody } from "./BudgetResponse"
import { Budget } from "../domain/BudgetItem"

export class BudgetCollectionResponse implements QueryResponse<
  Array<BudgetResponseBody>
> {
  response: Array<BudgetResponseBody>

  constructor(budget: Array<Budget>) {
    this.response = budget.map((x) => new BudgetResponse(x).response)
  }
}
