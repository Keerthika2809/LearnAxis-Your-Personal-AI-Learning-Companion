import { useState } from "react";

interface Props {
  onSpeech: (text: string) => void;
}

export default function VoiceInterview({ onSpeech }: Props) {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
recognition.continuous = false;
recognition.interimResults = false;
recognition.maxAlternatives = 1;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      console.log("🎤 Listening...");
      setListening(true);
    };

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      console.log("Recognized:", text);

      onSpeech(text);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech Error:", event.error);
      alert("Speech Error: " + event.error);
      setListening(false);
    };

    recognition.onend = () => {
      console.log("🎤 Stopped");
      setListening(false);
    };

    setTimeout(() => {
        recognition.start();
    }, 300);
  };

  return (
    <button
      onClick={startListening}
      className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl"
    >
      {listening ? "🎙 Listening..." : "🎤 Speak"}
    </button>
  );
}