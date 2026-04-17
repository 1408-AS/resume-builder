import { extractText } from "@/lib/extractText";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return Response.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const textRaw = await extractText(buffer, file.type);
    const text = textRaw.toLowerCase();

    let score = 0;
    const mistakes: string[] = [];
    const suggestions: string[] = [];
    const found_sections: string[] = [];

    // 1. Structure Analysis
    const sections = [
      "education",
      "skills",
      "projects",
      "experience",
      "summary",
      "objective",
    ];
    sections.forEach((s) => {
      if (text.includes(s)) {
        score += 8;
        found_sections.push(s);
      } else if (["education", "skills", "experience"].includes(s)) {
        mistakes.push(
          `Critical section missing: ${s.charAt(0).toUpperCase() + s.slice(1)}`,
        );
        suggestions.push(`Add a dedicated '${s}' section to pass ATS parsers.`);
      }
    });

    // 2. Length & Depth Analysis
    const wordCount = text.split(/\s+/).length;
    if (wordCount > 300 && wordCount < 1000) {
      score += 10;
    } else if (wordCount <= 300) {
      mistakes.push("Resume is too short lacking detail.");
      suggestions.push(
        "Expand on project descriptions and work responsibilities.",
      );
    } else {
      mistakes.push("Resume is unnecessarily long.");
      suggestions.push("Condense content to the most relevant 1-2 pages.");
    }

    // 3. Technical & Professional Keywords
    const techKeywords = [
      "react",
      "node",
      "mongodb",
      "javascript",
      "typescript",
      "python",
      "c++",
      "linux",
      "sql",
      "api",
      "git",
      "aws",
      "docker",
    ];
    let techCount = 0;
    techKeywords.forEach((k) => {
      if (text.includes(k)) techCount++;
    });

    if (techCount >= 5) score += 15;
    else {
      mistakes.push("Low density of hard skills/keywords.");
      suggestions.push(
        "Include more specific technologies and tools relevant to the job.",
      );
    }

    // 4. Action Verbs & Quantified Results
    const actionVerbs = [
      "developed",
      "managed",
      "led",
      "designed",
      "optimized",
      "increased",
      "reduced",
      "implemented",
      "created",
      "architected",
    ];
    let verbCount = 0;
    actionVerbs.forEach((v) => {
      if (text.includes(v)) verbCount++;
    });

    if (verbCount >= 3) score += 10;
    else
      suggestions.push(
        "Start bullet points with strong action verbs (e.g., Developed, Optimized).",
      );

    const hasNumbersOrMetrics = /\d+%|\$\d+|\d+x/i.test(text);
    if (hasNumbersOrMetrics) {
      score += 10;
    } else {
      mistakes.push("No quantified results detected.");
      suggestions.push(
        "Quantify your achievements using metrics, percentages, or dollar amounts.",
      );
    }

    // 5. Contact & Link Extraction
    if (text.includes("@") && text.includes(".com")) score += 5;
    else {
      mistakes.push("Email address not detected.");
      suggestions.push(
        "Ensure your professional email is clearly visible at the top.",
      );
    }

    if (/\+?\d{10,14}/.test(text)) score += 5;
    else {
      mistakes.push("Phone number format unrecognized.");
      suggestions.push("Add a standard format phone number.");
    }

    const hasProfessionalLinks = /(linkedin\.com|github\.com)/i.test(text);
    if (hasProfessionalLinks) score += 5;
    else
      suggestions.push(
        "Include links to your LinkedIn profile and GitHub portfolio.",
      );

    // Final Score Calculation
    score = Math.min(score, 100);

    let ranking = "Average";
    if (score >= 80) ranking = "Excellent (Top 10%)";
    else if (score >= 60) ranking = "Good (Needs Tweaks)";
    else if (score < 60) ranking = "Poor (Requires Rewrite)";

    return Response.json({
      ats_score: score,
      ranking,
      metrics: {
        word_count: wordCount,
        action_verbs_found: verbCount,
      },
      found_sections,
      mistakes,
      suggestions,
    });
  } catch (e) {
    console.error(e);
    return Response.json(
      {
        ats_score: 0,
        ranking: "Error",
        metrics: { word_count: 0, action_verbs_found: 0 },
        found_sections: [],
        mistakes: ["Failed to parse document."],
        suggestions: [
          "Ensure the file is a valid .docx format and not password protected.",
        ],
      },
      { status: 500 },
    );
  }
}
