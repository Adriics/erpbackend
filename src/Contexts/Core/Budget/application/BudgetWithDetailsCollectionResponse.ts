import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"
import { BudgetWithDetailsResponseBody } from "./FindByCriteriaWithDetails/BudgetWithDetailsResponse"

export class BudgetWithDetailsCollectionResponse implements QueryResponse<
  Array<BudgetWithDetailsResponseBody>
> {
  constructor(readonly response: Array<BudgetWithDetailsResponseBody>) {}
}
