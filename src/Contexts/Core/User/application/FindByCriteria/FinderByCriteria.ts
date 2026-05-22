import { User } from "@Core/User/domain/User"
import { UserRepository } from "@Core/User/domain/UserRepository"
import { Criteria } from "@Shared/domain/Criteria/Criteria"

export class FinderByCriteria {
  constructor(private readonly repository: UserRepository) {}

  async find(criteria: Criteria): Promise<Array<User>> {
    const results = await this.repository.search(criteria)
    return results
  }
}
