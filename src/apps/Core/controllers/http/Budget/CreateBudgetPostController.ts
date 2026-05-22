import { CommandBus } from "@Shared/infrastructure/CommandBus/CommandBus"
import { Controller } from "../../@types/Controller"
import { Request, Response } from "express"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { CreateBudgetCommand } from "@Core/Budget/application/Create/CreateBudgetCommand"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { ProductNotFound } from "@Core/Product/domain/Errors/ProductNotFound"
import { randomUUID } from "crypto"

export class CreateBudgetPostController implements Controller {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly tokenDecoder: TokenDecoder,
  ) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      if (!req.headers.authorization) return res.status(401).send()

      const tokenData = this.tokenDecoder.run(req.headers.authorization)

      const id = randomUUID()

      const { leadId, items } = req.body

      const command = new CreateBudgetCommand(
        id,
        leadId,
        tokenData.id,
        items,
      )

      await this.commandBus.dispatch(command)

      return res.status(201).json({
        id,
      })
    } catch (error) {
      console.log(error)
      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())

      if (error instanceof ProductNotFound)
        return res.status(404).send(error.getMessage())

      return res.status(500).send()
    }
  }
}
