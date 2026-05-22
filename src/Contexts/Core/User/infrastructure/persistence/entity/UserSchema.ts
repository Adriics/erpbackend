import { User } from "@Core/User/domain/User"
import { Id } from "@Core/User/domain/ValueObjects/Id"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { DeletedAt } from "@Shared/domain/SharedValueObjects/DeletedAt"
import { Email } from "@Core/User/domain/ValueObjects/Email"
import { Password } from "@Core/User/domain/ValueObjects/Password"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"
import { UserRole } from "@Core/User/domain/ValueObjects/UserRole"

export const UserSchema = new EntitySchema<User>({
  name: "User",
  target: User,
  tableName: "users",
  columns: {
    id: {
      type: String,
      primary: true,
      transformer: ValueObjectTransformer(Id),
    },
    name: {
      type: String,
      transformer: ValueObjectTransformer(Name),
    },
    email: {
      type: String,
      transformer: ValueObjectTransformer(Email),
    },
    password: {
      type: String,
      transformer: ValueObjectTransformer(Password),
    },
    phone: {
      type: String,
      transformer: ValueObjectTransformer(PhoneNumber),
    },
    role: {
      type: String,
      enum: UserRole,
      default: UserRole.WORKER
    },
    createdAt: {
      type: Date,
      createDate: true,
      transformer: ValueObjectTransformer(CreatedAt),
    },
    updatedAt: {
      type: Date,
      updateDate: true,
      transformer: ValueObjectTransformer(UpdatedAt),
    },
    deletedAt: {
      type: Date,
      nullable: true,
      deleteDate: true,
      transformer: ValueObjectTransformer(DeletedAt),
    },
  },
  indices: [
    {
      name: "IDX_USER_EMAIL",
      columns: ["email"],
      unique: true,
    },
  ],
})
