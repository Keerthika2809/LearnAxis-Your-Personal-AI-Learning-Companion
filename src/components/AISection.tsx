import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AISection = () => {
  const tools = [
    {
      icon: "🤖",
      title: "AI Tutor",
      desc: "Master any topic with step-by-step AI explanations.",
    },
    {
      icon: "📝",
      title: "Smart Notes",
      desc: "Generate beautiful notes instantly.",
    },
    {
      icon: "❓",
      title: "Quiz Generator",
      desc: "Practice with AI-generated MCQs.",
    },
    {
      icon: "🎯",
      title: "Career Roadmap",
      desc: "Personalized learning paths for your dream job.",
    },
    {
      icon: "📄",
      title: "Resume Analyzer",
      desc: "Improve ATS score and resume quality.",
    },
    {
      icon: "🎤",
      title: "Mock Interview",
      desc: "Practice interviews with AI before placements.",
    },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-violet-700 via-purple-700 to-indigo-700">

      {/* Background Blur */}
      <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-pink-400/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="text-center text-white mb-16">

          <h2 className="text-5xl font-extrabold mb-5">
            🚀 AI Powered Learning
          </h2>

          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Experience next-generation education powered by Google's Gemini AI.
            Learn faster, practice smarter and prepare for placements.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {tools.map((tool) => (

            <div
              key={tool.title}
              className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 text-white hover:scale-105 hover:bg-white/20 transition-all duration-300 shadow-2xl"
            >

              <div className="text-6xl mb-6">
                {tool.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {tool.title}
              </h3>

              <p className="opacity-90">
                {tool.desc}
              </p>

            </div>

          ))}

        </div>

        <div className="text-center mt-16">

          <Link to="/ai-studio">

            <Button
              className="bg-white text-purple-700 hover:bg-purple-100 rounded-full px-12 py-7 text-lg font-bold shadow-xl"
            >
              🚀 Launch AI Studio
            </Button>

          </Link>

        </div>

      </div>
    </section>
  );
};

export default AISection;