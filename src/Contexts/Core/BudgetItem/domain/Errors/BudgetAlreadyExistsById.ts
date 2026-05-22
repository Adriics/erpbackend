import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "../ValueObjects/Id"

export class BudgetAlreadyExistsById extends DomainError {
  protected code = "budget-already-exists-by-id"
  protected message

  constructor(id: Id) {
    super()
    this.message = `Budget with id ${id.valueOf()} already exists`
  }
}
