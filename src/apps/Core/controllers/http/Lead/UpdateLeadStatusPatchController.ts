import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { CommandBus } from "@Shared/domain/CommandBus/CommandBus"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { UpdateLeadStatusCommand } from "@Core/Lead/application/UpdateStatus/UpdateLeadStatusCommand"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { LeadNotFound } from "@Core/Lead/domain/Errors/LeadNotFound"

export class UpdateLeadStatusPatchController implements Controller {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly tokenDecoder: TokenDecoder,
  ) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      this.tokenDecoder.run(req.headers.authorization)

      const { id } = req.params
      const command = new UpdateLeadStatusCommand(id as string, req.body.status)

      await this.commandBus.dispatch(command)

      return res.status(200).send()
    } catch (e) {
      console.log(e)
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())
      if (e instanceof LeadNotFound) return res.status(404).send(e.getMessage())

      return res.status(500).send()
    }
  }
}
