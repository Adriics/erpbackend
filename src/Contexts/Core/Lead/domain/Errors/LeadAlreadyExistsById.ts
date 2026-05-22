import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "../ValueObjects/Id"

export class LeadAlreadyExistsById extends DomainError {
  protected code = "lead-already-exists"
  protected message

  constructor(id: Id) {
    super()
    this.message = `A lead with id ${id} already exists`
  }
}
