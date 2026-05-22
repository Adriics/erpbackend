import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { EntitySchema, Equal } from "typeorm"
import { Nullable } from "@Shared/domain/Nullable"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { Budget } from "@Core/Budget/domain/Budget"
import { BudgetRepository } from "@Core/Budget/domain/BudgetRepository"
import { BudgetSchema } from "./entity/BudgetSchema"

export class TypeOrmBudgetRepository
  extends TypeOrmRepository<Budget>
  implements BudgetRepository
{
  protected get entitySchema(): EntitySchema {
    return BudgetSchema
  }

  async find(id: Id): Promise<Nullable<Budget>> {
    return await (await this.repository()).findOneBy({ id: Equal(id) })
  }

  async search(criteria: Criteria): Promise<Budget[]> {
    return (await this.criteriaToQueryBuilder(criteria)).getMany()
  }

  async persist(product: Budget): Promise<void> {
    await (await this.repository()).save(product)
  }
}
