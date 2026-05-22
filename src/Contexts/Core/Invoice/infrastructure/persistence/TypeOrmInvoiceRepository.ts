import { TypeOrmRepository } from "@Shared/infrastructure/persistence/typeorm/TypeOrmRepository"
import { EntitySchema, Equal } from "typeorm"
import { Nullable } from "@Shared/domain/Nullable"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Invoice } from "@Core/Invoice/domain/Invoice"
import { InvoiceRepository } from "@Core/Invoice/domain/InvoiceRepository"
import { InvoiceSchema } from "./entity/InvoiceSchema"
import { Id } from "@Core/Invoice/domain/ValueObjects/Id"

export class TypeOrmInvoiceRepository
  extends TypeOrmRepository<Invoice>
  implements InvoiceRepository
{
  protected get entitySchema(): EntitySchema {
    return InvoiceSchema
  }

  async find(id: Id): Promise<Nullable<Invoice>> {
    return await (await this.repository()).findOneBy({ id: Equal(id) })
  }

  async search(criteria: Criteria): Promise<Invoice[]> {
    return (await this.criteriaToQueryBuilder(criteria)).getMany()
  }

  async persist(product: Invoice): Promise<void> {
    await (await this.repository()).save(product)
  }

  async findBySessionId(sessionId: string): Promise<Nullable<Invoice>> {
    return await (
      await this.repository()
    ).findOneBy({ stripeSessionId: Equal(sessionId) })
  }
}
