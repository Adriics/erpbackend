import { Id } from "../../domain/ValueObjects/Id"
import { LeadRepository } from "../../domain/LeadRepository"
import { LeadStatus } from "@Core/Lead/domain/LeadStatus"
import { LeadNotFound } from "@Core/Lead/domain/Errors/LeadNotFound"

export class StatusUpdater {
  constructor(private readonly repository: LeadRepository) {}

  async run(id: Id, status: LeadStatus) {
    const lead = await this.repository.find(id)

    if (!lead) throw new LeadNotFound(id)

    const updatedLead = lead.updateStatus(status)

    await this.repository.persist(updatedLead)
  }
}
