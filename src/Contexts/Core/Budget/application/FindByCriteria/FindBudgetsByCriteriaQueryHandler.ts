import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { FindBudgetsByCriteriaQuery } from "./FindBudgetsByCriteriaQuery"
import { FinderByCriteria } from "./FinderByCriteria"
import { Query } from "@Shared/domain/QueryBus/Query"
import { CriteriaHandler } from "@Shared/domain/Criteria/CriteriaHandler"
import { BudgetCollectionResponse } from "../BudgetCollectionResponse"

export class FindBudgetsByCriteriaQueryHandler
  extends CriteriaHandler
  implements QueryHandler<FindBudgetsByCriteriaQuery, BudgetCollectionResponse>
{
  constructor(private readonly finder: FinderByCriteria) {
    super()
  }

  subscribedTo(): Query {
    return FindBudgetsByCriteriaQuery
  }

  async handle(
    data: FindBudgetsByCriteriaQuery,
  ): Promise<BudgetCollectionResponse> {
    return new BudgetCollectionResponse(
      await this.finder.find(this.buildCriteria(data)),
    )
  }
}
