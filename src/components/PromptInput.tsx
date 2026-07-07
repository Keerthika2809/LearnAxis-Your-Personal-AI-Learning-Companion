interface PromptProps {
    prompt: string;
    setPrompt: (value: string) => void;
    loading: boolean;
    onSubmit: () => void;
    mode: string;
  }
  
  export default function PromptInput({
    prompt,
    setPrompt,
    loading,
    onSubmit,
    mode,
  }: PromptProps) {
  
    const suggestions: Record<string, string[]> = {
      "AI Tutor": [
        "Explain Binary Search",
        "Teach Java OOP",
        "Explain DBMS",
        "React Hooks",
        "Cloud Computing"
      ],
  
      "Notes Generator": [
        "Operating Systems",
        "Computer Networks",
        "SQL Joins",
        "Java Collections",
        "Machine Learning"
      ],
  
      "Quiz Generator": [
        "Java",
        "Python",
        "DBMS",
        "Aptitude",
        "Operating Systems"
      ],
  
      "Career Roadmap": [
        "Become an AI Engineer",
        "Prepare for Infosys",
        "Full Stack Developer",
        "Data Analyst",
        "Software Engineer"
      ]
    };
  
    return (
      <>
  
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask LearnAxis AI anything..."
          className="w-full border rounded-xl p-4 h-40 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
  
        <div className="flex flex-wrap gap-3 mt-5">
  
          {suggestions[mode]?.map((item) => (
  
            <button
              key={item}
              onClick={() => setPrompt(item)}
              className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white transition"
            >
              {item}
            </button>
  
          ))}
  
        </div>
  
        <button
          onClick={onSubmit}
          className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl font-semibold"
        >
          {loading ? "✨ Thinking..." : "✨ Generate with AI"}
        </button>
  
      </>
    );
  }