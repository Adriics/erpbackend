import { Command } from "@Shared/domain/CommandBus/Command"

export class UpdateLeadStatusCommand implements Command {
  constructor(
    readonly id: string,
    readonly status: string,
  ) {}
}
