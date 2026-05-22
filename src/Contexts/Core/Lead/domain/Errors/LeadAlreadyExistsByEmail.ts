import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Email } from "../ValueObjects/Email"

export class LeadAlreadyExistsByEmail extends DomainError {
  protected code = "lead-already-exists"
  protected message

  constructor(email: Email) {
    super()
    this.message = `A lead with email ${email} already exists`
  }
}
