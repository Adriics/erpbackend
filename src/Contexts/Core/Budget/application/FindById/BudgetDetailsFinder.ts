import { BudgetNotFound } from "@Core/Budget/domain/Errors/BudgetNotFound"
import { Id as BudgetId } from "@Core/Budget/domain/ValueObjects/Id"
import { BudgetDetailsDto, BudgetDetailsReadRepository } from "./BudgetDetailsReadRepository"

export class BudgetDetailsFinder {
  constructor(
    private readonly readRepository: BudgetDetailsReadRepository,
  ) { }

  async find(id: BudgetId): Promise<BudgetDetailsDto> {
    const details = await this.readRepository.findById(id)

    if (!details) throw new BudgetNotFound(id)

    return details
  }
}

