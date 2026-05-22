import { Command } from "@Shared/domain/CommandBus/Command"

export class CreateLeadCommand implements Command {
  constructor(
    readonly id: string,
    readonly name: string,
    readonly email: string,
    readonly password: string,
    readonly phone: string,
  ) {}
}
