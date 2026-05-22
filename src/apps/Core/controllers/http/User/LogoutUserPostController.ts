import { Controller } from "../../@types/Controller"
import { Request, Response } from "express"

export class LogoutUserPostController implements Controller {
  async run(req: Request, res: Response): Promise<Response> {
    try {
      return res.status(200).send()
    } catch (error) {
      console.log(error)
      return res.status(500).send()
    }
  }
}
