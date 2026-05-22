import { Query } from "@Shared/domain/QueryBus/Query"

export class FindLeadByIdQuery implements Query {
  constructor(readonly id: string) {}
}
