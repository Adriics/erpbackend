import { Invoice } from "@Core/Invoice/domain/Invoice"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export class FinderById {
  constructor(private readonly repository: InvoiceRepository) { }

  async find(id: Id): Promise<Nullable<Invoice>> {
    const invoice = await this.repository.find(id)
    return invoice
  }
}
