import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { EntitySchema, Equal } from "typeorm"
import { UserSchema } from "./entity/UserSchema"
import { Nullable } from "@Shared/domain/Nullable"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Id } from "../../domain/ValueObjects/Id"
import { User } from "../../domain/User"
import { UserRepository } from "../../domain/UserRepository"

export class TypeOrmUserRepository
  extends TypeOrmRepository<User>
  implements UserRepository {
  protected get entitySchema(): EntitySchema {
    return UserSchema
  }

  async find(id: Id): Promise<Nullable<User>> {
    return await (await this.repository()).findOneBy({ id: Equal(id) })
  }

  async search(criteria: Criteria): Promise<User[]> {
    return (await this.criteriaToQueryBuilder(criteria)).getMany()
  }

  async persist(user: User): Promise<void> {
    await (await this.repository()).save(user)
  }
}
