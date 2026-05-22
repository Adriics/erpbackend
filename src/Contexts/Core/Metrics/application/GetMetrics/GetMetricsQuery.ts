import { Query } from "@Shared/domain/Criteria/Query"

export class GetMetricsQuery implements Query {
  constructor(readonly filter: "all" | "week" | "month" | "year") {}
}
