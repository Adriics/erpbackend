import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { CreateBudgetCommand } from "./CreateBudgetCommand"
import { Creator } from "./Creator"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { Amount } from "@Core/Budget/domain/ValueObjects/Subtotal"

export class CreateBudgetCommandHandler implements CommandHandler<CreateBudgetCommand> {
  constructor(private readonly creator: Creator) {}

  subscribedTo(): Command {
    return CreateBudgetCommand
  }

  async handle(command: CreateBudgetCommand): Promise<void> {
    await this.creator.run(
      new Id(command.id),
      new Id(command.leadId),
      new Id(command.userId),
      new Id(command.productId),
      new Amount(command.amount),
    )
  }
}
