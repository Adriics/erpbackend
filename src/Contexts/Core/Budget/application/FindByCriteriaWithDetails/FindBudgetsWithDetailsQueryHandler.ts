import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { LeadRepository } from "@Core/Lead/domain/LeadRepository"
import { UserRepository } from "@Core/User/domain/UserRepository"
import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { BudgetWithDetailsResponse } from "./BudgetWithDetailsResponse"
import { FindBudgetsWithDetailsQuery } from "./FindBudgetsWithDetailsQuery"
import { CriteriaHandler } from "@Shared/domain/Criteria/CriteriaHandler"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { BudgetWithDetailsCollectionResponse } from "../BudgetWithDetailsCollectionResponse"
import { Id as BudgetId } from "@Core/Budget/domain/ValueObjects/Id"
import { Id as LeadId } from "@Core/Lead/domain/ValueObjects/Id"
import { Id as UserId } from "@Core/User/domain/ValueObjects/Id"
export class FindBudgetsWithDetailsQueryHandler
  extends CriteriaHandler
  implements
  QueryHandler<
    FindBudgetsWithDetailsQuery,
    BudgetWithDetailsCollectionResponse
  > {
  constructor(
    private readonly budgetRepository: BudgetRepository,
    private readonly userRepository: UserRepository,
    private readonly leadRepository: LeadRepository,
  ) {
    super()
  }

  subscribedTo() {
    return FindBudgetsWithDetailsQuery
  }

  async handle(
    query: FindBudgetsWithDetailsQuery,
  ): Promise<BudgetWithDetailsCollectionResponse> {
    const budgets = await this.budgetRepository.search(
      this.buildCriteria(query),
    )

    const details = await Promise.all(
      budgets.map(async (budget) => {
        const lead = await this.leadRepository.find(
          new LeadId(budget.leadId.valueOf()),
        )
        const user = await this.userRepository.find(
          new UserId(budget.userId.valueOf()),
        )

        return new BudgetWithDetailsResponse({
          id: budget.id.valueOf(),
          leadName: lead?.name.valueOf() ?? "Desconocido",
          userName: user?.name.valueOf() ?? "Desconocido",
          subtotal: Number(budget.subtotal.valueOf()),
          tax: Number(budget.tax.valueOf()),
          total: Number(budget.total.valueOf()),
          status: budget.status,
          createdAt: budget.createdAt.valueOf(),
        })

      }),
    )

    return new BudgetWithDetailsCollectionResponse(
      details.map((d) => d.response),
    )
  }
}
