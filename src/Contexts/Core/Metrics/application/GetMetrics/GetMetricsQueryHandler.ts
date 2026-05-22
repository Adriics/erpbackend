import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { Query } from "@Shared/domain/QueryBus/Query"
import { MetricsRepository } from "@Core/Metrics/domain/MetricsRepository"
import { GetMetricsQuery } from "./GetMetricsQuery"
import { MetricsResponse } from "../MetricsResponse"

export class GetMetricsQueryHandler implements QueryHandler<
  GetMetricsQuery,
  MetricsResponse
> {
  constructor(private readonly repository: MetricsRepository) {}

  subscribedTo(): Query {
    return GetMetricsQuery
  }

  async handle(query: GetMetricsQuery): Promise<MetricsResponse> {
    const to = new Date()
    let from: Date

    switch (query.filter) {
      case "week":
        from = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        break
      case "month":
        from = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        break
      case "year":
        from = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)
        break
      default:
        from = new Date(0)
        break
    }

    const [revenueByTime, revenueByProduct, revenueByUser] = await Promise.all([
      this.repository.getRevenueByTime(from, to),
      this.repository.getRevenueByProduct(from, to),
      this.repository.getRevenueByUser(from, to),
    ])

    return new MetricsResponse({
      revenueByTime,
      revenueByProduct,
      revenueByUser,
    })
  }
}
