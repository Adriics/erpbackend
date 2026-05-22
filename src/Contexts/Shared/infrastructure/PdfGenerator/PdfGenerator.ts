import { InvoicePdfData } from "../../../Core/Invoice/application/GetPdf/InvoicePdfResponse"

export interface PdfGenerator {
  generate(data: InvoicePdfData): Promise<Buffer>
}
