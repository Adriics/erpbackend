import { Request, Response } from "express"
import { Controller } from "../../@types/Controller"
import { CommandBus } from "@Shared/infrastructure/CommandBus/CommandBus"
import { CreateUserCommand } from "@Core/User/application/Create/CreateUserCommand"
import { UserAlreadyExistsById } from "@Core/User/domain/Errors/UserAlreadyExistsById"
import { UserAlreadyExistsByEmail } from "@Core/User/domain/Errors/UserAlreadyExistsByEmail"
import { UserRole } from "@Core/User/domain/ValueObjects/UserRole"
import { randomUUID } from "crypto"

export class RegisterUserPostController implements Controller {
  constructor(private readonly commandBus: CommandBus) { }

  async run(req: Request, res: Response): Promise<Response> {
    const { name, email, password, phone } = req.body

    try {
      const id = randomUUID()

      const command = new CreateUserCommand(
        id,
        name,
        email,
        password,
        phone,
        UserRole.WORKER
      )
      await this.commandBus.dispatch(command)

      return res.status(201).json({
        id,
        name,
        email,
        phone,
        role: UserRole.WORKER
      })

    } catch (error) {
      console.error("Error in RegisterUserPostController:", error)

      if (error instanceof UserAlreadyExistsById)
        return res.status(400).send(error.getMessage())
      if (error instanceof UserAlreadyExistsByEmail)
        return res.status(400).send(error.getMessage())

      return res.status(500).send()
    }
  }
}
