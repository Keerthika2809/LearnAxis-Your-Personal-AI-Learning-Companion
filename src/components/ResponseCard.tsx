import ReactMarkdown from "react-markdown";

interface ResponseProps {
  response: string;
}

export default function ResponseCard({ response }: ResponseProps) {
  if (!response) return null;

  return (
    <div className="mt-8 rounded-3xl bg-gradient-to-br from-white to-purple-50 shadow-2xl border border-purple-100 p-8">
      <h2 className="text-2xl font-bold text-purple-700 mb-5">
        🤖 AI Response
      </h2>

      <div className="prose max-w-none prose-purple">
        <ReactMarkdown>{response}</ReactMarkdown>
      </div>
    </div>
  );
}