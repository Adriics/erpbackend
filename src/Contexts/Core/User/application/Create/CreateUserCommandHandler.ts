import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Creator } from "./Creator"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { Email } from "../../domain/ValueObjects/Email"
import { CreateUserCommand } from "./CreateUserCommand"
import { Password } from "../../domain/ValueObjects/Password"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"
import { Id } from "@Core/User/domain/ValueObjects/Id"
import { UserRole } from "@Core/User/domain/ValueObjects/UserRole"

export class CreateUserCommandHandler implements CommandHandler<CreateUserCommand> {
  constructor(private readonly creator: Creator) { }

  subscribedTo(): Command {
    return CreateUserCommand
  }

  async handle(command: CreateUserCommand): Promise<void> {
    await this.creator.run(
      new Id(command.id),
      new Name(command.name),
      new Email(command.email),
      Password.create(command.password),
      new PhoneNumber(command.phone),
      command.role,
    )
  }
}
