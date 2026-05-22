import { QueryBus } from "@Shared/domain/QueryBus/QueryBus"
import { Controller } from "../../@types/Controller"
import e, { Request, Response } from "express"
import { LoginQuery } from "@Core/User/application/Login/LoginQuery"
import { LoginResponse } from "@Core/User/application/Login/LoginResponse"
import { UserAlreadyExistsByEmail } from "@Core/User/domain/Errors/UserAlreadyExistsByEmail"
import { UserAlreadyExistsById } from "@Core/User/domain/Errors/UserAlreadyExistsById"
import { CannotDecode } from "@Shared/domain/TokenDecoder/Errors/CannotDecode"

export class LoginUserPostController implements Controller {
  constructor(private readonly queryBus: QueryBus) {}

  async run(req: Request, res: Response): Promise<Response> {
    try {
      const { email, password } = req.body
      const query = new LoginQuery(email, password)
      const result = await this.queryBus.ask<LoginResponse>(query)

      return res.status(200).json(result.response)
    } catch (error) {
      console.log("LoginUserPostController error:", error)

      if (error instanceof CannotDecode)
        return res.status(401).send(error.getMessage())
      if (error instanceof UserAlreadyExistsById)
        return res.status(400).send(error.getMessage())
      if (error instanceof UserAlreadyExistsByEmail)
        return res.status(400).send(error.getMessage())

      return res.status(500).send()
    }
  }
}
