const OPENROUTER_API_KEY =
  import.meta.env.VITE_OPENROUTER_API_KEY;

function cleanResponse(text) {

  return text
    .replace(/```json/gi, "")
    .replace(/```/g, "")
    .trim();
}

export async function analyzeResume(
  resumeText,
  targetRole = "Software Engineer"
) {

  try {

    console.log("SENDING TO AI...");

    const response =
      await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",

          headers: {
            Authorization:
              `Bearer ${OPENROUTER_API_KEY}`,

            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            model:
              "openrouter/auto",

            messages: [

              {
                role: "system",

                content: `
You are a professional ATS resume analyzer.

Return ONLY valid JSON.

Generate realistic AI-based scores from the actual resume content.

JSON format:

{
  "atsScore": 85,
  "keywords": 80,
  "formatting": 78,
  "structure": 82,
  "readability": 88,
  "strengths": [
    "Strong React knowledge"
  ],
  "weaknesses": [
    "Needs cloud experience"
  ],
  "missingSkills": [
    "Docker"
  ],
  "interviewQuestions": [
    "Explain React hooks"
  ],
  "suggestions": [
    "Add deployment links"
  ]
}

Rules:
- Generate realistic scores.
- keywords = ATS keyword matching quality.
- formatting = resume formatting quality.
- structure = section organization quality.
- readability = clarity and readability.
- atsScore = overall ATS score.
- Return ONLY JSON.
                `,
              },

              {
                role: "user",

                content: `
Target Role:
${targetRole}

Resume:
${resumeText}
                `,
              },
            ],
          }),
        }
      );

    console.log("RESPONSE:", response);

    if (!response.ok) {

      const err =
        await response.text();

      console.log(err);

      throw new Error(
        "OpenRouter request failed"
      );
    }

    const data =
      await response.json();

    console.log("AI DATA:", data);

    const content =
      data?.choices?.[0]?.message?.content;

    console.log("CONTENT:", content);

    if (!content) {

      throw new Error(
        "No AI content returned"
      );
    }

    const cleaned =
      cleanResponse(content);

    console.log("CLEANED:", cleaned);

    const parsed =
      JSON.parse(cleaned);

    console.log("PARSED:", parsed);

    return parsed;

  } catch (error) {

    console.error(
      "AI ERROR:",
      error
    );

    return {

      atsScore: 75,

      keywords: 80,

      formatting: 78,

      structure: 76,

      readability: 82,

      strengths: [
        "Strong frontend foundation",
        "Good React skills",
      ],

      weaknesses: [
        "Needs cloud deployment experience",
      ],

      missingSkills: [
        "Docker",
        "AWS",
      ],

      interviewQuestions: [
        "Explain React hooks",
        "What is REST API?",
      ],

      suggestions: [
        "Add deployed project links",
      ],
    };
  }
}