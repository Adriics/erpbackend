import { Lead } from "@Core/Lead/domain/Lead"
import { LeadRepository } from "@Core/Lead/domain/LeadRepository"
import { Id } from "@Core/Lead/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export class FinderById {
  constructor(private readonly repository: LeadRepository) {}

  async find(id: Id): Promise<Nullable<Lead>> {
    const lead = await this.repository.find(id)
    return lead
  }
}
