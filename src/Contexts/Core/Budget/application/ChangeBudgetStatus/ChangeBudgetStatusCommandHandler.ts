import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { ChangeBudgetStatusCommand } from "./ChangeBudgetStatusCommand"
import { ChangeStatus } from "./ChangeStatus"
import { Command } from "@Shared/domain/CommandBus/Command"
import { BudgetStatus } from "@Core/Budget/domain/ValueObjects/BudgetStatus"

export class ChangeBudgetStatusCommandHandler implements CommandHandler<ChangeBudgetStatusCommand> {
  constructor(private readonly changeStatus: ChangeStatus) {}

  subscribedTo(): Command {
    return ChangeBudgetStatusCommand
  }

  async handle(command: ChangeBudgetStatusCommand): Promise<void> {
    await this.changeStatus.run(
      new Id(command.id),
      command.status as BudgetStatus,
    )
  }
}
