import { Lead } from "@Core/Lead/domain/Lead"
import { LeadRepository } from "@Core/Lead/domain/LeadRepository"
import { Criteria } from "@Shared/domain/Criteria/Criteria"

export class FinderByCriteria {
  constructor(private readonly repository: LeadRepository) {}

  async find(criteria: Criteria): Promise<Array<Lead>> {
    const results = await this.repository.search(criteria)
    return results
  }
}
