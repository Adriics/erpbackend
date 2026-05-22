import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { FindLeadsByCriteriaQuery } from "./FindLeadsByCriteriaQuery"
import { FinderByCriteria } from "./FinderByCriteria"
import { Query } from "@Shared/domain/QueryBus/Query"
import { CriteriaHandler } from "@Shared/domain/Criteria/CriteriaHandler"
import { LeadCollectionResponse } from "../LeadCollectionReponse"

export class FindLeadsByCriteriaQueryHandler
  extends CriteriaHandler
  implements QueryHandler<FindLeadsByCriteriaQuery, LeadCollectionResponse>
{
  constructor(private readonly finder: FinderByCriteria) {
    super()
  }

  subscribedTo(): Query {
    return FindLeadsByCriteriaQuery
  }

  async handle(
    data: FindLeadsByCriteriaQuery,
  ): Promise<LeadCollectionResponse> {
    return new LeadCollectionResponse(
      await this.finder.find(this.buildCriteria(data)),
    )
  }
}
