import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { FindInvoicesByCriteriaQuery } from "./FindInvoicesByCriteriaQuery"
import { FinderByCriteria } from "./FinderByCriteria"
import { Query } from "@Shared/domain/QueryBus/Query"
import { CriteriaHandler } from "@Shared/domain/Criteria/CriteriaHandler"
import { InvoiceCollectionResponse } from "../InvoiceCollectionResponse"

export class FindInvoicesByCriteriaQueryHandler
  extends CriteriaHandler
  implements
    QueryHandler<FindInvoicesByCriteriaQuery, InvoiceCollectionResponse>
{
  constructor(private readonly finder: FinderByCriteria) {
    super()
  }

  subscribedTo(): Query {
    return FindInvoicesByCriteriaQuery
  }

  async handle(
    data: FindInvoicesByCriteriaQuery,
  ): Promise<InvoiceCollectionResponse> {
    return new InvoiceCollectionResponse(
      await this.finder.find(this.buildCriteria(data)),
    )
  }
}
