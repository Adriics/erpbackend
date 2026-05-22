import { Query } from "@Shared/domain/QueryBus/Query"

export class FindBudgetByIdQuery implements Query {
  constructor(readonly id: string) { }
}
