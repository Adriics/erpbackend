import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "../ValueObjects/Id"

export class BudgetNotFound extends DomainError {
  protected code = "budget-not-found"
  protected message

  constructor(id: Id) {
    super()
    this.message = `A budget with id ${id} wasn't found`
  }
}
