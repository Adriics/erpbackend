import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { CommandBus } from "@Shared/domain/CommandBus/CommandBus"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { CreateLeadCommentCommand } from "@Core/LeadComment/application/Create/CreateLeadCommentCommand"

export class CreateLeadCommentPostController implements Controller {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly tokenDecoder: TokenDecoder,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      const tokenData = this.tokenDecoder.run(req.headers.authorization)

      const { leadId } = req.params

      const command = new CreateLeadCommentCommand(
        req.body.id,
        leadId as string,
        tokenData.id,
        req.body.content,
      )

      await this.commandBus.dispatch(command)

      return res.status(201).send()
    } catch (e) {
      console.log(e)
      if (e instanceof CannotDecode) return res.status(401).send(e.getMessage())

      return res.status(500).send()
    }
  }
}
