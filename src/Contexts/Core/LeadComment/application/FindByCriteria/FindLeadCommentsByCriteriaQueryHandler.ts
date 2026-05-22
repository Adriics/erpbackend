import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { FindLeadCommentsByCriteriaQuery } from "./FindLeadCommentsByCriteriaQuery"
import { FinderByCriteria } from "./FinderByCriteria"
import { Query } from "@Shared/domain/QueryBus/Query"
import { CriteriaHandler } from "@Shared/domain/Criteria/CriteriaHandler"
import { LeadCommentCollectionResponse } from "../LeadCommentCollectionResponse"

export class FindLeadCommentsByCriteriaQueryHandler
  extends CriteriaHandler
  implements
    QueryHandler<FindLeadCommentsByCriteriaQuery, LeadCommentCollectionResponse>
{
  constructor(private readonly finder: FinderByCriteria) {
    super()
  }

  subscribedTo(): Query {
    return FindLeadCommentsByCriteriaQuery
  }

  async handle(
    data: FindLeadCommentsByCriteriaQuery,
  ): Promise<LeadCommentCollectionResponse> {
    return new LeadCommentCollectionResponse(
      await this.finder.find(this.buildCriteria(data)),
    )
  }
}
