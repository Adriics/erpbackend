export interface MetricsRepository {
  getRevenueByTime(from: Date, to: Date): Promise<number>
  getRevenueByProduct(
    from: Date,
    to: Date,
  ): Promise<Array<{ productId: string; revenue: number }>>
  getRevenueByUser(
    from: Date,
    to: Date,
  ): Promise<Array<{ userId: string; revenue: number }>>
}
