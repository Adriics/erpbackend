import { Query } from '@Shared/domain/QueryBus/Query'

export class LoginQuery implements Query {
  constructor(
    readonly email: string,
    readonly password: string
  ) {}
}
