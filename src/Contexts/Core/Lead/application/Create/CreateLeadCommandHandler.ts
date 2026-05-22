import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Creator } from "./Creator"
import { Id } from "../../domain/ValueObjects/Id"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { Email } from "../../domain/ValueObjects/Email"
import { CreateLeadCommand } from "./CreateLeadCommand"
import { Password } from "../../domain/ValueObjects/Password"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"

export class CreateLeadCommandHandler implements CommandHandler<CreateLeadCommand> {
  constructor(private readonly creator: Creator) {}

  subscribedTo(): Command {
    return CreateLeadCommand
  }

  async handle(command: CreateLeadCommand): Promise<void> {
    await this.creator.run(
      new Id(command.id),
      new Name(command.name),
      new Email(command.email),
      Password.create(command.password),
      new PhoneNumber(command.phone),
    )
  }
}
