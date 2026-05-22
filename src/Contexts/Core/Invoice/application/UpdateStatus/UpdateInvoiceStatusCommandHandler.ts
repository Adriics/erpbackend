import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { UpdateInvoiceStatusCommand } from "./UpdateInvoiceStatusCommand"
import { StatusUpdater } from "./StatusUpdater"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Id } from "@Core/Invoice/domain/ValueObjects/Id"

export class UpdateInvoiceStatusCommandHandler implements CommandHandler<UpdateInvoiceStatusCommand> {
  constructor(private readonly statusUpdater: StatusUpdater) { }

  subscribedTo(): Command {
    return UpdateInvoiceStatusCommand
  }

  async handle(command: UpdateInvoiceStatusCommand): Promise<void> {
    await this.statusUpdater.run(command.invoiceId)
  }
}
