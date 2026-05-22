import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { CreateProductCommand } from "./CreateProductCommand"
import { Creator } from "./Creator"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Id } from "@Core/Product/domain/ValueObjects/Id"
import { Name } from "@Core/Product/domain/ValueObjects/Name"
import { Description } from "@Core/Product/domain/ValueObjects/Description"
import { Price } from "@Core/Product/domain/ValueObjects/Price"
import { Stock } from "@Core/Product/domain/ValueObjects/Stock"
import { Category } from "@Core/Product/domain/ValueObjects/Category"

export class CreateProductCommandHandler implements CommandHandler<CreateProductCommand> {
  constructor(private readonly creator: Creator) {}

  subscribedTo(): Command {
    return CreateProductCommand
  }

  async handle(command: CreateProductCommand): Promise<void> {
    await this.creator.run(
      new Id(command.id),
      new Name(command.name),
      new Description(command.description),
      new Price(command.price),
      new Stock(command.stock),
      new Category(command.category),
    )
  }
}
