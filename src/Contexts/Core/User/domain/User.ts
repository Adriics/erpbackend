import { AggregateRoot } from "@Shared/domain/AggregateRoot"
import { Nullable } from "@Shared/domain/Nullable"
import { DeletedAt } from "./ValueObjects/DeletedAt"
import { Email } from "./ValueObjects/Email"
import { Id } from "./ValueObjects/Id"
import { Password } from "./ValueObjects/Password"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { UserRole } from "./ValueObjects/UserRole"

export class User extends AggregateRoot {
  constructor(
    readonly id: Id,
    readonly name: Name,
    readonly email: Email,
    readonly password: Password,
    readonly phone: PhoneNumber,
    readonly role: UserRole,
    readonly createdAt: CreatedAt,
    readonly updatedAt: UpdatedAt,
    readonly deletedAt: Nullable<DeletedAt>,
  ) {
    super()
  }

  static create(
    id: Id,
    name: Name,
    email: Email,
    password: Password,
    phone: PhoneNumber,
    role: UserRole
  ): User {
    return new User(
      id,
      name,
      email,
      password,
      phone,
      role,
      new CreatedAt(new Date()),
      new UpdatedAt(new Date()),
      null,
    )
  }

  updatePassword(password: Password): User {
    return new User(
      this.id,
      this.name,
      this.email,
      password,
      this.phone,
      this.role,
      this.createdAt,
      this.updatedAt,
      this.deletedAt,
    )
  }

  update(name: Name): User {
    return new User(
      this.id,
      name,
      this.email,
      this.password,
      this.phone,
      this.role,
      this.createdAt,
      new UpdatedAt(new Date()),
      this.deletedAt,
    )
  }

  delete(): User {
    return new User(
      this.id,
      this.name,
      this.email,
      this.password,
      this.phone,
      this.role,
      this.createdAt,
      this.updatedAt,
      new DeletedAt(new Date()),
    )
  }
}
