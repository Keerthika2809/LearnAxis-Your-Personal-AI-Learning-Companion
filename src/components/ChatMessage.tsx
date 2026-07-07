import ReactMarkdown from "react-markdown";

interface Props {
  role: "user" | "ai";
  text: string;
}

export default function ChatMessage({ role, text }: Props) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } mb-5`}
    >
      <div
        className={`max-w-3xl rounded-2xl px-5 py-4 shadow-lg ${
          isUser
            ? "bg-purple-600 text-white"
            : "bg-white border"
        }`}
      >
        <div className="font-bold mb-2">
          {isUser ? "👤 You" : "🤖 LearnAxis AI"}
        </div>

        {isUser ? (
          text
        ) : (
          <div className="prose max-w-none">
            <ReactMarkdown>{text}</ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}