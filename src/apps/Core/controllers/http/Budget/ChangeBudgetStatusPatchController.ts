import { CommandBus } from "@Shared/infrastructure/CommandBus/CommandBus"
import { Controller } from "../../@types/Controller"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { Request, Response } from "express"
import { ChangeBudgetStatusCommand } from "@Core/Budget/application/ChangeBudgetStatus/ChangeBudgetStatusCommand"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { BudgetNotFound } from "@Core/Budget/domain/Errors/BudgetNotFound"

export class ChangeBudgetStatusPatchController implements Controller {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly tokenDecoder: TokenDecoder,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      this.tokenDecoder.run(req.headers.authorization)

      const command = new ChangeBudgetStatusCommand(
        req.params.id as string,
        req.body.status,
      )

      await this.commandBus.dispatch(command)

      return res.status(200).send()
    } catch (error) {
      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())

      if (error instanceof BudgetNotFound)
        return res.status(404).send(error.getMessage())

      return res.status(500).send()
    }
  }
}
