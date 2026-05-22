import { DomainError } from "@Shared/domain/Errors/DomainError"
import { Id } from "../ValueObjects/Id"

export class InsufficientStock extends DomainError {
  protected code = "insufficient-stock"
  protected message

  constructor(id: Id, requested: number, available: number) {
    super()
    this.message = `Product ${id.valueOf()} has insufficient stock: requested ${requested}, available ${available}`
  }
}
