import { LeadAlreadyExistsById } from "../../domain/Errors/LeadAlreadyExistsById"
import { LeadAlreadyExistsByEmail } from "../../domain/Errors/LeadAlreadyExistsByEmail"
import { Lead } from "../../domain/Lead"
import { Email } from "../../domain/ValueObjects/Email"
import { Id } from "../../domain/ValueObjects/Id"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { Password } from "../../domain/ValueObjects/Password"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Filter } from "@Shared/domain/Criteria/Filter"
import { Filters } from "@Shared/domain/Criteria/Filters"
import { LeadRepository } from "../../domain/LeadRepository"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"

export class Creator {
  constructor(private readonly repository: LeadRepository) {}

  async run(
    id: Id,
    name: Name,
    email: Email,
    password: Password,
    phone: PhoneNumber,
  ) {
    await this.checkIfLeadExists(id, email)

    const hashedPassword = await Password.hash(password)
    const lead = Lead.create(id, name, email, hashedPassword, phone)

    await this.repository.persist(lead)
  }

  private async checkIfLeadExists(id: Id, email: Email) {
    const existingLeadById = await this.repository.find(id)

    if (existingLeadById) throw new LeadAlreadyExistsById(existingLeadById.id)

    const existingLeadByEmail = (
      await this.repository.search(
        new Criteria(
          new Filters([Filter.simple("email", "=", email.valueOf())]),
        ),
      )
    ).pop()

    if (existingLeadByEmail)
      throw new LeadAlreadyExistsByEmail(existingLeadByEmail.email)
  }
}
