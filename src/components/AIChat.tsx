import { useState } from "react";
import { askGemini } from "@/services/gemini";
import PromptInput from "./PromptInput";
import ResponseCard from "./ResponseCard";
import VoiceInterview from "./VoiceInterview";

interface AIChatProps {
  mode: string;
}

export default function AIChat({ mode }: AIChatProps) {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSpeech = (text: string) => {
    setPrompt(text);
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    let finalPrompt = "";

    switch (mode) {
      case "AI Tutor":
        finalPrompt = `
You are LearnAxis AI Tutor.

Teach the following topic as if you are teaching a college student.
Keep the explanation concise (around 200 words).
Focus on important concepts only.
Avoid unnecessary repetition.

Use this format:

# 📌 Definition

# 📖 Explanation

# 💡 Real-world Example

# 🖥 Simple Code Example

# ⭐ Interview Questions

# 📝 Quick Revision

Topic:

${prompt}
`;
        break;

      case "Notes Generator":
        finalPrompt = `
Generate professional study notes.

Format:

# Title

## Key Concepts

## Important Points

## Advantages

## Disadvantages

## Interview Questions

Topic:

${prompt}
`;
        break;

      case "Quiz Generator":
        finalPrompt = `
Generate exactly 5 MCQs.

Format:

Question

A)

B)

C)

D)

Correct Answer

Explanation

Topic:

${prompt}
`;
        break;

      case "Career Roadmap":
        finalPrompt = `
Create an 8-week roadmap.

Week 1

Week 2

Week 3

Week 4

Week 5

Week 6

Week 7

Week 8

Skills

Projects

Resources

Interview Tips

Career Goal:

${prompt}
`;
        break;

        case "Resume Analyzer":
  finalPrompt = `
You are an ATS Resume Expert.

Analyze this resume professionally.

Return the answer using Markdown.

# ⭐ Overall Score (/100)

# 📄 ATS Score

# 💪 Strengths

# ⚠ Weaknesses

# 🛠 Missing Skills

# 🚀 Suggested Projects

# 📚 Certifications to Add

# 🎯 Interview Tips

Resume:

${prompt}
`;
break;
case "Mock Interview":
  finalPrompt = `
You are a professional HR interviewer.

The candidate has answered an interview question.

Evaluate the answer professionally.

Return your response in Markdown.

Keep the response under 250 words.
Be concise and practical.

# ⭐ Overall Score (/10)

# 👍 Strengths

# 👎 Areas for Improvement

# 💡 Better Sample Answer

# 🎯 Interview Tips

Candidate Answer:

${prompt}
`;
  break;

      default:
        finalPrompt = prompt;
    }

    const result = await askGemini(finalPrompt);

setResponse(result);

// 🔊 AI speaks a shorter version (about 20–30 seconds)
const cleanText = result.replace(/[#*`>-]/g, "");

const speechText =
  cleanText.length > 500
    ? cleanText.substring(0, 500) + "..."
    : cleanText;

const speech = new SpeechSynthesisUtterance(speechText);

speech.lang = "en-US";
speech.rate = 1;
speech.pitch = 1;
speech.volume = 1;

window.speechSynthesis.cancel();
window.speechSynthesis.speak(speech);

setLoading(false);
setPrompt("");
  };

  return (
    <>
      <PromptInput
        prompt={prompt}
        setPrompt={setPrompt}
        loading={loading}
        onSubmit={handleSubmit}
        mode={mode}
      />
      {mode === "Mock Interview" && (
  <div className="mt-6 flex justify-center">
    <VoiceInterview onSpeech={handleSpeech} />
  </div>
)}

      <ResponseCard response={response} />
    </>
  );
}