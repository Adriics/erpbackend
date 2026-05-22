import { User } from "@Core/User/domain/User"
import { UserRepository } from "@Core/User/domain/UserRepository"
import { Id } from "@Core/User/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export class FinderById {
  constructor(private readonly repository: UserRepository) {}

  async find(id: Id): Promise<Nullable<User>> {
    const user = await this.repository.find(id)
    return user
  }
}
