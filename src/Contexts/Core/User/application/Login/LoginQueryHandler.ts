import { QueryHandler } from '@Shared/domain/QueryBus/QueryHandler'
import { LoginResponse } from './LoginResponse'
import { Authenticator } from './Authenticator'
import { Email } from '@Core/User/domain/ValueObjects/Email'
import { Password } from '@Core/User/domain/ValueObjects/Password'
import { LoginQuery } from './LoginQuery'

export class LoginQueryHandler implements QueryHandler<LoginQuery, LoginResponse> {
  constructor(private readonly authenticator: Authenticator) {}

  subscribedTo(): any {
    return LoginQuery
  }

  async handle(query: LoginQuery): Promise<LoginResponse> {
    return await this.authenticator.run(new Email(query.email), new Password(query.password))
  }
}
