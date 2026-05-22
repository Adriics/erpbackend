import { Command } from "@Shared/domain/CommandBus/Command"

export class CreateLeadCommentCommand implements Command {
  constructor(
    readonly id: string,
    readonly leadId: string,
    readonly userId: string,
    readonly content: string,
  ) {}
}
