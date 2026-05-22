import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Id } from "./ValueObjects/Id"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { Email } from "./ValueObjects/Email"
import { Password } from "./ValueObjects/Password"
import { PhoneNumber } from "../../../Shared/domain/SharedValueObjects/PhoneNumber"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { LeadStatus } from "./LeadStatus"

export class Lead extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly name: Name,
    readonly email: Email,
    readonly password: Password,
    readonly status: LeadStatus = LeadStatus.NEW,
    readonly phone: PhoneNumber,
    readonly createdAt: CreatedAt,
    readonly updatedAt: UpdatedAt,
  ) {
    super()
  }

  static create(
    id: Id,
    name: Name,
    email: Email,
    password: Password,
    phone: PhoneNumber = new PhoneNumber(""),
  ): Lead {
    return new Lead(
      id,
      name,
      email,
      password,
      LeadStatus.NEW,
      phone,
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
    )
  }

  updateStatus(status: LeadStatus): Lead {
    return new Lead(
      this.id,
      this.name,
      this.email,
      this.password,
      status,
      this.phone,
      this.createdAt,
      new UpdatedAt(new Date()),
    )
  }
}
