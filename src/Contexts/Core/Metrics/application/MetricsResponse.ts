import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type MetricsResponseBody = {
  readonly revenueByTime: number
  readonly revenueByProduct: Array<{
    productId: string
    revenue: number
  }>
  readonly revenueByUser: Array<{
    userId: string
    revenue: number
  }>
}

export class MetricsResponse implements QueryResponse<MetricsResponseBody> {
  constructor(readonly response: MetricsResponseBody) {}
}
