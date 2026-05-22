import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { GetMetricsQuery } from "@Core/Metrics/application/GetMetrics/GetMetricsQuery"
import { MetricsResponse } from "@Core/Metrics/application/MetricsResponse"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

export class GetMetricsGetController implements Controller {
  constructor(
    private readonly queryBus: QueryBus,
    private readonly tokenDecoder: TokenDecoder,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      this.tokenDecoder.run(req.headers.authorization)

      const filter =
        (req.query.filter as "all" | "week" | "month" | "year") ?? "all"

      const query = new GetMetricsQuery(filter)
      const result = await this.queryBus.ask<MetricsResponse>(query)

      return res.status(200).json(result.response)
    } catch (e) {
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
      return res.status(500).send()
    }
  }
}
