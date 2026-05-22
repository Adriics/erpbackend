import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { Command } from "@Shared/domain/CommandBus/Command"
import { StatusUpdater } from "./StatusUpdater"
import { Id } from "../../domain/ValueObjects/Id"
import { UpdateLeadStatusCommand } from "./UpdateLeadStatusCommand"
import { LeadStatus } from "@Core/Lead/domain/LeadStatus"

export class UpdateLeadStatusCommandHandler implements CommandHandler<UpdateLeadStatusCommand> {
  constructor(private readonly statusUpdater: StatusUpdater) {}

  subscribedTo(): Command {
    return UpdateLeadStatusCommand
  }

  async handle(command: UpdateLeadStatusCommand): Promise<void> {
    await this.statusUpdater.run(
      new Id(command.id),
      command.status as LeadStatus,
    )
  }
}
