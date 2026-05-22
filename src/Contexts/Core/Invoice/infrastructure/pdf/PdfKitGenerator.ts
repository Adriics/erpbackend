import PDFDocument from "pdfkit"
import { PdfGenerator } from "@Shared/infrastructure/PdfGenerator/PdfGenerator"
import { InvoicePdfData } from "@Core/Invoice/application/GetPdf/InvoicePdfResponse"

export class PdfKitGenerator implements PdfGenerator {
  async generate(data: InvoicePdfData): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument()
      const chunks: Buffer[] = []

      doc.on("data", (chunk) => chunks.push(chunk))
      doc.on("end", () => resolve(Buffer.concat(chunks)))
      doc.on("error", reject)

      // 👇 TODO tu contenido
      doc.fontSize(20).text("FACTURA", { align: "center" })
      doc.moveDown()

      doc.fontSize(12).text(`ID: ${data.invoice.id}`)
      doc.text(`Fecha: ${data.invoice.createdAt.toISOString()}`)
      doc.text(`Estado: ${data.invoice.status}`)
      doc.moveDown()

      doc.fontSize(14).text("Cliente")
      doc.fontSize(12).text(`Nombre: ${data.lead.name}`)
      doc.text(`Email: ${data.lead.email}`)
      doc.text(`Teléfono: ${data.lead.phone}`)
      doc.moveDown()

      doc.fontSize(14).text("Productos")
      data.items.forEach((item) => {
        doc
          .fontSize(12)
          .text(
            `${item.productName} - Cantidad: ${item.quantity} - Precio: ${item.unitPrice}€ - Total: ${item.total.toFixed(2)}€`,
          )
      })
      doc.moveDown()

      doc.fontSize(14).text("Totales")
      doc
        .fontSize(12)
        .text(`Subtotal (sin IVA): ${data.invoice.subtotal.toFixed(2)}€`)
      doc.text(`IVA (21%): ${data.invoice.tax.toFixed(2)}€`)
      doc.fontSize(14).text(`Total: ${data.invoice.amount.toFixed(2)}€`)

      if (data.invoice.stripePaymentLink) {
        doc.moveDown()
        doc
          .fontSize(12)
          .text(`Enlace de pago: ${data.invoice.stripePaymentLink}`)
      }

      doc.end()
    })
  }
}
