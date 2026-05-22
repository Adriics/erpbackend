import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Creator } from "./Creator"
import { Id } from "../../domain/ValueObjects/Id"
import { Content } from "@Core/LeadComment/domain/ValueObjects/Content"
import { CreateLeadCommentCommand } from "./CreateLeadCommentCommand"

export class CreateLeadCommentCommandHandler implements CommandHandler<CreateLeadCommentCommand> {
  constructor(private readonly creator: Creator) {}

  subscribedTo(): Command {
    return CreateLeadCommentCommand
  }

  async handle(command: CreateLeadCommentCommand): Promise<void> {
    await this.creator.run(
      new Id(command.id),
      new Id(command.leadId),
      new Id(command.userId),
      new Content(command.content),
    )
  }
}
