import mammoth from "mammoth";

export async function extractText(
  buffer: Buffer,
  fileType: string,
): Promise<string> {
  const validTypes = [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
  ];

  if (!validTypes.includes(fileType)) {
    throw new Error("Invalid file type. Please upload a .docx file.");
  }

  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    throw new Error("Failed to extract text from document.");
  }
}
