import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler";
import { FindBudgetByIdQuery } from "./FindBudgetByIdQuery";
import { BudgetWithDetailsResponse } from "../FindByCriteriaWithDetails/BudgetWithDetailsResponse";
import { Query } from "@Shared/domain/QueryBus/Query";
import { Id } from "@Core/Budget/domain/ValueObjects/Id";
import { BudgetDetailsFinder } from "./BudgetDetailsFinder";


export class FindBudgetByIdWithDetailsQueryHandler implements QueryHandler<FindBudgetByIdQuery, BudgetWithDetailsResponse> {

    constructor(private readonly finder: BudgetDetailsFinder) { }

    subscribedTo(): Query {
        return FindBudgetByIdQuery
    }

    async handle(query: FindBudgetByIdQuery): Promise<BudgetWithDetailsResponse> {
        const result = await this.finder.find(new Id(query.id))
        return new BudgetWithDetailsResponse(result)
    }
}