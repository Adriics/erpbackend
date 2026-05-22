import { BudgetDetailsDto, BudgetDetailsReadRepository } from "@Core/Budget/application/FindById/BudgetDetailsReadRepository"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"
import { DataSource } from "typeorm"

type RawRow = {
  b_id: string
  b_subtotal: string | number
  b_tax: string | number
  b_total: string | number
  b_status: string
  b_createdAt: Date
  lead_name: string | null
  user_name: string | null
  i_productId: string | null
  i_quantity: number | null
  i_unitPrice: string | number | null
  product_name: string | null
}

export class TypeOrmBudgetDetailsReadRepository implements BudgetDetailsReadRepository {
  constructor(private readonly connection: Promise<DataSource>) { }

  async findById(id: Id): Promise<Nullable<BudgetDetailsDto>> {
    const connection = await this.connection

    const rows = await connection
      .createQueryBuilder()
      .select(`b.id`, "b_id")
      .addSelect(`b.subtotal`, "b_subtotal")
      .addSelect(`b.tax`, "b_tax")
      .addSelect(`b.total`, "b_total")
      .addSelect(`b.status`, "b_status")
      .addSelect(`b.createdAt`, "b_createdAt")
      .addSelect(`l.name`, "lead_name")
      .addSelect(`u.name`, "user_name")
      .addSelect(`i.productId`, "i_productId")
      .addSelect(`i.quantity`, "i_quantity")
      .addSelect(`i.unitPrice`, "i_unitPrice")
      .addSelect(`p.name`, "product_name")
      .from("budgets", "b")
      .leftJoin("leads", "l", `l.id = b."leadId"`)
      .leftJoin("users", "u", `u.id = b."userId"`)
      .leftJoin("budget_items", "i", `i."budgetId" = b.id`)
      .leftJoin("products", "p", `p.id = i."productId"`)
      .where("b.id = :id", { id: id.valueOf() })
      .getRawMany<RawRow>()

    if (rows.length === 0) return null

    const first = rows[0]

    const items = rows
      .filter((r) => r.i_productId != null)
      .map((r) => ({
        productId: String(r.i_productId),
        productName: r.product_name ?? "Desconocido",
        quantity: Number(r.i_quantity ?? 0),
        unitPrice: Number(r.i_unitPrice ?? 0),
      }))

    return {
      id: String(first.b_id),
      leadName: first.lead_name ?? "Desconocido",
      userName: first.user_name ?? "Desconocido",
      subtotal: Number(first.b_subtotal),
      tax: Number(first.b_tax),
      total: Number(first.b_total),
      status: String(first.b_status),
      createdAt: new Date(first.b_createdAt),
      items,
    }
  }
}

