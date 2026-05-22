import { CommandHandler } from "@Shared/domain/CommandBus/CommandHandler"
import { CreateBudgetCommand } from "./CreateBudgetCommand"
import { Creator } from "./Creator"
import { Command } from "@Shared/domain/CommandBus/Command"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { ProductRepository } from "@Core/Product/domain/ProductRepository"
import { ProductNotFound } from "@Core/Product/domain/Errors/ProductNotFound"
import { Id as ProductId } from "@Core/Product/domain/ValueObjects/Id"

export class CreateBudgetCommandHandler implements CommandHandler<CreateBudgetCommand> {
  constructor(
    private readonly creator: Creator,
    private readonly productRepository: ProductRepository,
  ) {}

  subscribedTo(): Command {
    return CreateBudgetCommand
  }

  async handle(command: CreateBudgetCommand): Promise<void> {
    const itemsWithPrice = await Promise.all(
      command.items.map(async (item) => {
        const product = await this.productRepository.find(
          new ProductId(item.productId),
        )

        if (!product) throw new ProductNotFound(new ProductId(item.productId))

        return {
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: Number(product.price.valueOf()),
        }
      }),
    )

    await this.creator.run(
      new Id(command.id),
      new Id(command.leadId),
      new Id(command.userId),
      itemsWithPrice,
    )
  }
}
