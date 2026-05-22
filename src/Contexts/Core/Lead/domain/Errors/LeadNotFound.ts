import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "../ValueObjects/Id"

export class LeadNotFound extends DomainError {
  protected code = "lead-not-found"
  protected message

  constructor(id: Id) {
    super()
    this.message = `A lead with id ${id} wasn't found`
  }
}
