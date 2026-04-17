import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from "docx";
import { saveAs } from "file-saver";

const createHeading = (text: string) => {
  return new Paragraph({
    children: [
      new TextRun({ text: text, bold: true, size: 24, color: "000000" }),
    ],
    heading: HeadingLevel.HEADING_2,
    border: {
      bottom: {
        color: "000000",
        space: 1,
        style: BorderStyle.SINGLE,
        size: 12,
      },
    },
    spacing: { before: 240, after: 120 },
  });
};

export const generateDocument = async (data: any) => {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: { margin: { top: 720, right: 720, bottom: 720, left: 720 } },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: (data.personalInfo.name || "YOUR NAME").toUpperCase(),
                bold: true,
                size: 32,
                color: "000000",
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `${data.personalInfo.location || "Location"} | ${data.personalInfo.email || "Email"} | ${data.personalInfo.linkedin || "LinkedIn"} | ${data.personalInfo.phone || "Phone"}`,
                size: 20,
                color: "000000",
              }),
            ],
          }),

          ...(data.summary
            ? [
                createHeading("SUMMARY"),
                new Paragraph({
                  alignment: AlignmentType.JUSTIFIED,
                  children: [
                    new TextRun({
                      text: data.summary,
                      size: 22,
                      color: "000000",
                    }),
                  ],
                }),
              ]
            : []),

          ...(data.education.some((e: any) => e.degree || e.school)
            ? [
                createHeading("EDUCATION"),
                ...data.education
                  .filter((e: any) => e.degree || e.school)
                  .flatMap((edu: any) => [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: edu.degree,
                          bold: true,
                          size: 22,
                          color: "000000",
                        }),
                      ],
                    }),
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: `${edu.school} ${edu.year ? `(${edu.year})` : ""} | `,
                          size: 22,
                          color: "000000",
                        }),
                        new TextRun({
                          text: edu.score || "",
                          size: 22,
                          color: "000000",
                        }),
                      ],
                      spacing: { after: 120 },
                    }),
                  ]),
              ]
            : []),

          ...(data.skills.some((s: any) => s.category || s.items)
            ? [
                createHeading("TECHNICAL SKILLS"),
                ...data.skills
                  .filter((s: any) => s.category || s.items)
                  .map((skill: any) => {
                    return new Paragraph({
                      children: [
                        new TextRun({
                          text: skill.category ? `${skill.category}: ` : "",
                          bold: true,
                          size: 22,
                          color: "000000",
                        }),
                        new TextRun({
                          text: skill.items || "",
                          size: 22,
                          color: "000000",
                        }),
                      ],
                    });
                  }),
              ]
            : []),

          ...(data.projects.some((p: any) => p.name || p.points.length > 0)
            ? [
                createHeading("PROJECTS"),
                ...data.projects
                  .filter((p: any) => p.name || p.points.length > 0)
                  .flatMap((proj: any) => [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: proj.name,
                          bold: true,
                          size: 22,
                          color: "000000",
                        }),
                      ],
                      spacing: { before: 120 },
                    }),
                    ...proj.points.map(
                      (point: string) =>
                        new Paragraph({
                          text: point,
                          bullet: { level: 0 },
                          style: "ListParagraph",
                        }),
                    ),
                  ]),
              ]
            : []),

          ...(data.achievements.length > 0
            ? [
                createHeading("ACHIEVEMENTS"),
                ...data.achievements.map(
                  (ach: string) =>
                    new Paragraph({
                      text: ach,
                      bullet: { level: 0 },
                      style: "ListParagraph",
                    }),
                ),
              ]
            : []),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = data.personalInfo.name
    ? `${data.personalInfo.name.replace(/\s+/g, "_")}_Resume.docx`
    : "Resume.docx";
  saveAs(blob, fileName);
};
