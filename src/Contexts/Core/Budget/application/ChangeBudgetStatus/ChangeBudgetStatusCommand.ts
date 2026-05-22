import { Command } from "@Shared/domain/CommandBus/Command"

export class ChangeBudgetStatusCommand implements Command {
  constructor(
    readonly id: string,
    readonly status: string,
  ) {}
}
