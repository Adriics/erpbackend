import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { EntitySchema, Equal } from "typeorm"
import { Nullable } from "@Shared/domain/Nullable"
import { BudgetItemRepository } from "@Core/BudgetItem/domain/BudgetItemRepository"
import { BudgetItem } from "@Core/BudgetItem/domain/BudgetItem"
import { Id } from "@Core/BudgetItem/domain/ValueObjects/Id"
import { BudgetItemSchema } from "./entity/BudgetItemSchema"

export class TypeOrmBudgetItemRepository
  extends TypeOrmRepository<BudgetItem>
  implements BudgetItemRepository
{
  async findByBudgetId(budgetId: Id): Promise<Array<BudgetItem>> {
    return await (
      await this.repository()
    ).findBy({
      budgetId: Equal(budgetId.valueOf()),
    })
  }

  protected get entitySchema(): EntitySchema {
    return BudgetItemSchema
  }

  async find(id: Id): Promise<Nullable<BudgetItem>> {
    return await (await this.repository()).findOneBy({ id: Equal(id) })
  }

  async persist(product: BudgetItem): Promise<void> {
    await (await this.repository()).save(product)
  }
}
