import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { Id } from "@Core/LeadComment/domain/ValueObjects/Id"
import { LeadComment } from "@Core/LeadComment/domain/LeadComment"
import { Content } from "@Core/LeadComment/domain/ValueObjects/Content"

export const LeadCommentSchema = new EntitySchema<LeadComment>({
  name: "LeadComment",
  target: LeadComment,
  tableName: "lead_comments",
  columns: {
    id: {
      type: String,
      primary: true,
      transformer: ValueObjectTransformer(Id),
    },
    leadId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    userId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    content: {
      type: String,
      transformer: ValueObjectTransformer(Content),
    },
    createdAt: {
      type: Date,
      createDate: true,
      transformer: ValueObjectTransformer(CreatedAt),
    },
  },
})
