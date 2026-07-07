import { useEffect, useState } from "react";
import FeatureCard from "@/components/FeatureCard";
import AIChat from "@/components/AIChat";

export default function AIStudio() {
  const [selectedTool, setSelectedTool] = useState("AI Tutor");
  useEffect(() => {
    if (selectedTool === "Mock Interview") {
      const welcome = new SpeechSynthesisUtterance(
        "Welcome to LearnAxis AI Interview. Please introduce yourself and click Generate with AI."
      );
  
      welcome.lang = "en-US";
  
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(welcome);
    }
  }, [selectedTool]);

  const tools = [
    {
      title: "AI Tutor",
      description: "Learn concepts with AI explanations.",
      icon: "🤖",
    },
    {
      title: "Notes Generator",
      description: "Generate smart study notes instantly.",
      icon: "📝",
    },
    {
      title: "Quiz Generator",
      description: "Practice with AI-generated MCQs.",
      icon: "❓",
    },
    {
      title: "Career Roadmap",
      description: "Plan your learning journey.",
      icon: "🎯",
    },
    {
      title: "Resume Analyzer",
      description: "Analyze resumes and improve ATS score.",
      icon: "📄",
    },
    {
      title: "Mock Interview",
      description: "Practice interviews with AI voice.",
      icon: "🎤",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* ================= HERO ================= */}

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-600 text-white p-10 shadow-2xl mb-10">

          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>

          <div className="absolute bottom-0 left-0 w-56 h-56 bg-pink-300/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">

            <h1 className="text-5xl font-extrabold">
              🚀 LearnAxis AI
            </h1>

            <p className="mt-4 text-xl text-purple-100">
              Your Personal AI Learning Companion
            </p>

            <p className="mt-2">
              Learn • Practice • Build • Get Placed
            </p>

          </div>

        </div>

        {/* ================= STATS ================= */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">

            <h2 className="text-3xl font-bold text-purple-600">
              24/7
            </h2>

            <p className="mt-2 text-gray-600">
              AI Tutor
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">

            <h2 className="text-3xl font-bold text-purple-600">
              500+
            </h2>

            <p className="mt-2 text-gray-600">
              Notes Generated
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">

            <h2 className="text-3xl font-bold text-purple-600">
              1000+
            </h2>

            <p className="mt-2 text-gray-600">
              Quiz Questions
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition">

            <h2 className="text-3xl font-bold text-purple-600">
              8 Weeks
            </h2>

            <p className="mt-2 text-gray-600">
              Career Roadmaps
            </p>

          </div>

        </div>

        {/* ================= FEATURE CARDS ================= */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

          {tools.map((tool) => (

            <FeatureCard
              key={tool.title}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              onClick={() => setSelectedTool(tool.title)}
            />

          ))}

        </div>

        {/* ================= AI CHAT ================= */}

        <div className="bg-white rounded-3xl shadow-2xl p-8">

          <h2 className="text-3xl font-bold text-purple-700 mb-2">

            {selectedTool}

          </h2>

          <p className="text-gray-500 mb-6">

            Choose a topic below and let LearnAxis AI help you.

          </p>

          <AIChat mode={selectedTool} />

        </div>

        {/* ================= FOOTER ================= */}

        <div className="text-center mt-12 text-gray-500">

          Built with ❤️ using React • Gemini AI • LearnAxis

        </div>

      </div>

    </div>
  );
}