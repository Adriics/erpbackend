import { DomainError } from "@Shared/domain/Errors/DomainError"

export class InvoiceNotFound extends DomainError {
  protected code = "invoice-not-found"
  protected message

  constructor(id: string) {
    super()
    this.message = `A invoice with id ${id} wasn't found`
  }
}
