import { CommandBus } from "@Shared/infrastructure/CommandBus/CommandBus"
import { Controller } from "../../@types/Controller"
import { Request, Response } from "express"
import { CreateProductCommand } from "@Core/Product/application/Create/CreateProductCommand"
import { ProductAlreadyExists } from "@Core/Product/domain/Errors/ProductAlreadyExists"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

export class CreateProductPostController implements Controller {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly tokenDecoder: TokenDecoder,
  ) {}

  async run(req: Request, res: Response): Promise<Response> {
    const { name, description, price, stock, category } = req.body

    try {
      if (!req.headers.authorization) return res.status(401).send()
      this.tokenDecoder.run(req.headers.authorization)

      const command = new CreateProductCommand(
        req.params.id as string,
        name,
        description,
        price,
        stock,
        category,
      )
      await this.commandBus.dispatch(command)
      return res.status(201).send()
    } catch (error) {
      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())

      if (error instanceof ProductAlreadyExists) {
        return res.status(409).json({ message: error.getMessage() })
      }

      console.error("Error in CreateProductPostController:", error)
      return res.status(500).send()
    }
  }
}
