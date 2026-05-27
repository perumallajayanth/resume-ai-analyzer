import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker

export async function extractPdfText(file) {
  if (!(file instanceof File)) {
    throw new Error('Please provide a valid PDF file.')
  }

  if (file.type !== 'application/pdf') {
    throw new Error('Only PDF files are supported.')
  }

  try {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise

    let extractedText = ''

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum)
      const textContent = await page.getTextContent()
      const pageText = textContent.items.map((item) => item.str).join(' ')
      extractedText += `${pageText}\n`
    }

    const plainText = extractedText.replace(/\n{3,}/g, '\n\n').trim()

    if (!plainText) {
      throw new Error('No readable text found in this PDF.')
    }

    return plainText
  } catch (error) {
    throw new Error(error?.message || 'Failed to extract text from PDF.')
  }
}
