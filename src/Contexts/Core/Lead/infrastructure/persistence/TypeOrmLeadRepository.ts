import { LeadRepository } from "../../domain/LeadRepository"
import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { EntitySchema, Equal } from "typeorm"
import { Id } from "../../domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { LeadSchema } from "./entity/LeadSchema"
import { Lead } from "../../domain/Lead"

export class TypeOrmLeadRepository
  extends TypeOrmRepository<Lead>
  implements LeadRepository {
  protected get entitySchema(): EntitySchema {
    return LeadSchema
  }

  async find(id: Id): Promise<Nullable<Lead>> {
    return await (await this.repository()).findOneBy({ id: Equal(id) })
  }

  async search(criteria: Criteria): Promise<Lead[]> {
    const qb = await this.criteriaToQueryBuilder(criteria)
    console.log("SQL:", qb.getSql())
    const results = await qb.getMany()
    console.log("Results:", results)
    return results ?? []
  }

  async persist(user: Lead): Promise<void> {
    await (await this.repository()).save(user)
  }
}
