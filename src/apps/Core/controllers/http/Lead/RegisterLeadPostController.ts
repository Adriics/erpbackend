import { Request, Response } from "express"
import { CommandBus } from "@Shared/domain/CommandBus/CommandBus"
import { Controller } from "../../@types/Controller"
import { CreateLeadCommand } from "@Core/Lead/application/Create/CreateLeadCommand"
import { LeadAlreadyExistsByEmail } from "@Core/Lead/domain/Errors/LeadAlreadyExistsByEmail"
import { LeadAlreadyExistsById } from "@Core/Lead/domain/Errors/LeadAlreadyExistsById"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"
import { TokenDecoder } from "@Shared/domain/TokenDecoder/TokenDecoder"
import { randomUUID } from "crypto"

export class RegisterLeadPostController implements Controller {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly tokenDecoder: TokenDecoder,
  ) { }

  async run(req: Request, res: Response): Promise<Response> {
    try {
      const id = randomUUID()

      const command = new CreateLeadCommand(
        id,
        req.body.name,
        req.body.email,
        req.body.password,
        req.body.phone,
      )

      await this.commandBus.dispatch(command)

      return res.status(201).json({
        id,
        message: "Lead created successfully"
      })
    } catch (e) {
      console.log("Error en RegisterLeadPostController", e)
      if (e instanceof CannotDecode) return res.status(401).json({
        message: "No autenticado"
      })
      if (e instanceof LeadAlreadyExistsById)
        return res.status(400).send(e.getMessage())
      if (e instanceof LeadAlreadyExistsByEmail)
        return res.status(400).send(e.getMessage())


      return res.status(500).send()
    }
  }
}
