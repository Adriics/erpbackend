import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { EntitySchema, Equal } from "typeorm"
import { Id } from "../../domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { LeadComment } from "@Core/LeadComment/domain/LeadComment"
import { LeadCommentRepository } from "@Core/LeadComment/domain/LeadCommentRepository"
import { LeadCommentSchema } from "./entity/LeadCommentSchema"

export class TypeOrmLeadCommentRepository
  extends TypeOrmRepository<LeadComment>
  implements LeadCommentRepository
{
  protected get entitySchema(): EntitySchema {
    return LeadCommentSchema
  }

  async find(id: Id): Promise<Nullable<LeadComment>> {
    return await (
      await this.repository()
    ).findOneBy({
      id: Equal(id.valueOf()),
    })
  }

  async search(criteria: Criteria): Promise<LeadComment[]> {
    const qb = await this.criteriaToQueryBuilder(criteria)
    console.log("SQL:", qb.getSql())
    const results = await qb.getMany()
    console.log("Results:", results)
    return results ?? []
  }

  async persist(comment: LeadComment): Promise<void> {
    await (await this.repository()).save(comment)
  }

  async findByLeadId(leadId: Id): Promise<Array<LeadComment>> {
    return await (
      await this.repository()
    ).findBy({
      leadId: Equal(leadId.valueOf()),
    })
  }
}
