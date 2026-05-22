import { DataSource } from "typeorm"
import { MetricsRepository } from "../domain/MetricsRepository"

export class TypeOrmMetricsRepository implements MetricsRepository {
  constructor(private readonly connection: Promise<DataSource>) {}

  async getRevenueByTime(from: Date, to: Date): Promise<number> {
    const dataSource = await this.connection
    const result = await dataSource.query(
      `SELECT COALESCE(SUM(amount), 0) as revenue 
       FROM invoices 
       WHERE status = 'PAID' 
       AND "createdAt" BETWEEN $1 AND $2`,
      [from, to],
    )
    return Number(result[0].revenue)
  }

  async getRevenueByProduct(
    from: Date,
    to: Date,
  ): Promise<Array<{ productId: string; revenue: number }>> {
    const dataSource = await this.connection
    const result = await dataSource.query(
      `SELECT bi."productId", COALESCE(SUM(bi."unitPrice" * bi.quantity), 0) as revenue
       FROM invoices i
       JOIN budgets b ON i."budgetId" = b.id
       JOIN budget_items bi ON bi."budgetId" = b.id
       WHERE i.status = 'PAID'
       AND i."createdAt" BETWEEN $1 AND $2
       GROUP BY bi."productId"`,
      [from, to],
    )
    return result.map((r: any) => ({
      productId: r.productId,
      revenue: Number(r.revenue),
    }))
  }

  async getRevenueByUser(
    from: Date,
    to: Date,
  ): Promise<Array<{ userId: string; revenue: number }>> {
    const dataSource = await this.connection
    const result = await dataSource.query(
      `SELECT "userId", COALESCE(SUM(amount), 0) as revenue
       FROM invoices
       WHERE status = 'PAID'
       AND "createdAt" BETWEEN $1 AND $2
       GROUP BY "userId"`,
      [from, to],
    )
    return result.map((r: any) => ({
      userId: r.userId,
      revenue: Number(r.revenue),
    }))
  }
}
