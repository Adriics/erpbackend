import "./env/loadEnv"
import DI from "./dependencyInjection/DI"
import { Server } from "./server"
import { EventBus } from "@Shared/domain/EventBus/EventBus"
import { Creator } from "@Core/Invoice/application/Create/Creator"
import { BudgetAcceptedSubscriber } from "@Core/Invoice/application/BudgetAcceptedSubscriber"
import { InvoicePaidStockSubscriber } from "@Core/Product/application/AdjustStock/InvoicePaidStockSubscriber"
import { BudgetItemRepository } from "@Core/BudgetItem/domain/BudgetItemRepository"
import { StockAdjuster } from "@Core/Product/application/AdjustStock/StockAdjuster"
import { Filters } from "@Shared/domain/Criteria/Filters"
import { User } from "@Core/User/domain/User"
import { UserRepository } from "@Core/User/domain/UserRepository"
import { UserRole } from "@Core/User/domain/ValueObjects/UserRole"
import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Filter } from "@Shared/domain/Criteria/Filter"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"
import { Id } from "@Core/User/domain/ValueObjects/Id"
import { Email } from "@Core/User/domain/ValueObjects/Email"
import { Password } from "@Core/User/domain/ValueObjects/Password"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { randomUUID } from "crypto"


let application: Server
const di = DI.getInstance()

export const starter = async () => {
  await di.initialize()

  if (process.env.NODE_ENV === "development") {
    const userRepository =
      di.resolve<UserRepository>("User.Repository")

    const existingAdmin = await userRepository.search(
      new Criteria(
        new Filters([
          Filter.simple("email", "=", "admin@system.com"),
        ]),
      ),
    )

    // Panta, he definido un usuario inicial para garantizar el acceso al sistema desde el primer arranque,
    // sin necesidad de procesos externos de registro. Me parecia mejor para el ERP, como no se definía nada mas en el enunciado
    // no he querido complicarme mas en esto

    if (existingAdmin.length === 0) {
      const hashedPassword = await Password.hash(
        Password.create("admin1234"),
      )

      const admin = User.create(
        new Id(randomUUID()),
        new Name("System Admin"),
        new Email("admin@system.com"),
        hashedPassword,
        new PhoneNumber("000000000"),
        UserRole.ADMIN,
      )

      await userRepository.persist(admin)

      console.log("✅ Admin por defecto creado")
    }
  }

  const eventBus = di.resolve<EventBus>("Shared.EventBus")
  const invoiceCreator = di.resolve<Creator>("Invoice.Create.Creator")
  const budgetItemRepository =
    di.resolve<BudgetItemRepository>("BudgetItem.Repository")
  const stockAdjuster = di.resolve<StockAdjuster>(
    "Product.AdjustStock.StockAdjuster",
  )

  eventBus.addSubscribers([
    new BudgetAcceptedSubscriber(invoiceCreator),
    new InvoicePaidStockSubscriber(budgetItemRepository, stockAdjuster),
  ])

  application = new Server()
  await application.start()
}

try {
  starter()
} catch (e) {
  console.log("DI Error:", e)
  process.exit(1)
}

process.on("SIGTERM", function onSigterm() {
  console.log("Got SIGTERM. Graceful shutdown start", new Date().toISOString())
  application.stop()
  process.exit()
})

process.on("uncaughtException", (err) => {
  console.log("uncaughtException", err)
  process.exit(1)
})
