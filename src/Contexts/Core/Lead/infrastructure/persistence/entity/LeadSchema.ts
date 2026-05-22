import { Id } from "../../../domain/ValueObjects/Id"
import { Name } from "@Shared/domain/SharedValueObjects/Name"
import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { Email } from "../../../domain/ValueObjects/Email"
import { Password } from "../../../domain/ValueObjects/Password"
import { Lead } from "../../../domain/Lead"
import { PhoneNumber } from "@Shared/domain/SharedValueObjects/PhoneNumber"
import { LeadStatus } from "@Core/Lead/domain/LeadStatus"

export const LeadSchema = new EntitySchema<Lead>({
  name: "Lead",
  target: Lead,
  tableName: "leads",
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
    status: {
      type: String,
      enum: LeadStatus,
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
  },
})
