import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "../ValueObjects/Id"

export class CommentAlreadyExistsById extends DomainError {
  protected code = "comment-already-exists"
  protected message

  constructor(id: Id) {
    super()
    this.message = `A comment with id ${id} already exists`
  }
}
