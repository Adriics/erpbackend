import { QueryHandler } from "@Shared/domain/QueryBus/QueryHandler"
import { Query } from "@Shared/domain/QueryBus/Query"
import { FindUserByIdQuery } from "./FindUserByIdQuery"
import { FinderById } from "./FinderById"
import { UserResponse } from "../UserResponse"
import { Id } from "@Core/User/domain/ValueObjects/Id"
import { UserNotFound } from "@Core/User/domain/Errors/UserNotFound"

export class FindUserByIdQueryHandler implements QueryHandler<
  FindUserByIdQuery,
  UserResponse
> {
  constructor(private readonly finder: FinderById) {}

  subscribedTo(): Query {
    return FindUserByIdQuery
  }

  async handle(query: FindUserByIdQuery): Promise<UserResponse> {
    const user = await this.finder.find(new Id(query.id))

    if (!user) throw new UserNotFound(new Id(query.id))

    return new UserResponse(user)
  }
}
