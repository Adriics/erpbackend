import { Invoice } from "@Core/Invoice/domain/Invoice"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"
import { Criteria } from "@Shared/domain/Criteria/Criteria"

export class FinderByCriteria {
  constructor(private readonly repository: InvoiceRepository) {}

  async find(criteria: Criteria): Promise<Array<Invoice>> {
    const results = await this.repository.search(criteria)
    return results
  }
}
