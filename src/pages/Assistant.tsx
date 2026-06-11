import { useState, useEffect, useRef } from "react";

export default function AssistantSandbox() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([]);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);


  const recognitionRef = useRef<any>(null);

  //voice loader (female voice)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

useEffect(() => {

  const loadVoices = () => {
    const available = speechSynthesis.getVoices();
    setVoices(available);
  };

  loadVoices();

  speechSynthesis.onvoiceschanged = loadVoices;

}, []);


  // Load saved chat
  useEffect(() => {
    const saved = localStorage.getItem("finsakhi-chat");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  // Save chat
  useEffect(() => {
    localStorage.setItem("finsakhi-chat", JSON.stringify(messages));
  }, [messages]);

  // Detect language
  const detectLanguage = (text: string) => {
    const tamil = /[\u0B80-\u0BFF]/;
    const hindi = /[\u0900-\u097F]/;

    if (tamil.test(text)) return "ta-IN";
    if (hindi.test(text)) return "hi-IN";

    return "en-IN";
  };

  // Clean speech text
  const cleanSpeech = (text: string) => {
    return text
      .replace(/\*/g, "")
      .replace(/#/g, "")
      .replace(/\?/g, "")
      .replace(/\n/g, " ");
  };

  // Short speech version
  const shortenSpeech = (text: string) => {
    const sentences = text.split(".");
    return sentences.slice(0, 2).join(".") + ".";
  };

  // Speech Recognition setup
  useEffect(() => {

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-IN";

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuestion(transcript);
    };

    recognitionRef.current = recognition;

  }, []);

  const startListening = () => {

    if (!recognitionRef.current) return;

    speechSynthesis.cancel();

    recognitionRef.current.start();
  };

  const stopAssistant = () => {

    speechSynthesis.cancel();

    if (recognitionRef.current) recognitionRef.current.stop();

    setListening(false);
  };

  // Speak response
const speak = (text: string, lang: string) => {
  const cleaned = cleanSpeech(text);
  const shortSpeech = shortenSpeech(cleaned);

  const utterance = new SpeechSynthesisUtterance(shortSpeech);
utterance.lang = "en-US";

  const start = () => {
    const voices = speechSynthesis.getVoices();

    // Prefer female voice if available
    let voice =
      voices.find(v => v.lang === lang && /female/i.test(v.name)) ||
      voices.find(v => v.lang === lang) ||
      voices[0];

    if (voice) utterance.voice = voice;

    utterance.pitch = 1.1;
    utterance.rate = 1;

    setSpeaking(true);

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    speechSynthesis.speak(utterance);
  };

  // If voices not loaded yet, wait for them
  const voices = speechSynthesis.getVoices();
  if (!voices.length) {
    speechSynthesis.onvoiceschanged = start;
  } else {
    start(); 
  }
};


  const askGemini = async () => {

    if (!question.trim()) return;

    const userMessage = question;

    const lang = detectLanguage(userMessage);

    setQuestion("");

    setMessages(prev => [...prev, { role: "user", text: userMessage }]);

    setLoading(true);

    try {

      const systemPrompt = {
        role: "user",
        parts: [
          {
            text: `
You are FinSakhi, a friendly personal finance assistant for India.

User context:
Assume the user is a student or early-career professional living in India.

You help with:
• saving money
• budgeting
• loans and EMI
• credit score
• investing
• taxes in India
• financial fraud awareness

Rules:

1. ONLY answer finance related questions.

2. If the question is unrelated to finance reply exactly:
"I'm here to help with financial questions only."

3. Structure answers clearly with bullet points.

4. Respond in the SAME language as the user.

5. Keep explanations simple and practical.
`
          }
        ]
      };

      const chatHistory = [
        systemPrompt,
        ...messages.map(msg => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        }))
      ];

      chatHistory.push({
        role: "user",
        parts: [{ text: userMessage }]
      });

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
          import.meta.env.VITE_GEMINI_API_KEY,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: chatHistory,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 400
            }
          })
        }
      );

      const data = await response.json();

      const aiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received.";

      setMessages(prev => [
        ...prev,
        { role: "assistant", text: aiText }
      ]);

      

    } catch (error) {

      console.error("Gemini error:", error);

      setMessages(prev => [
        ...prev,
        { role: "assistant", text: "Error connecting to assistant." }
      ]);
    }

    setLoading(false);
  };

  const newChat = () => {
    setMessages([]);
    localStorage.removeItem("finsakhi-chat");
  };

  return (
    <div className="w-full flex justify-center p-8">

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow p-6">

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">FinSakhi Assistant Sandbox</h1>

          <button
            onClick={newChat}
            className="text-sm bg-gray-200 px-3 py-1 rounded-lg"
          >
            New Chat
          </button>
        </div>

        <div className="h-80 overflow-y-auto border rounded-xl p-4 mb-4 space-y-3">

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl max-w-[75%] ${
                msg.role === "user"
                  ? "bg-emerald-600 text-white ml-auto"
                  : "bg-gray-200 text-black"
              }`}
            >
              <div className="flex items-start gap-2">

  <div className="whitespace-pre-wrap leading-relaxed flex-1">
    {msg.text}
  </div>

  {msg.role === "assistant" && (
    //speak button 
   <button
  onClick={() => {

    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      setSpeaking(false);
    } else {
      const lang = detectLanguage(msg.text);
      speak(msg.text, lang);
    }

  }}
  className="text-gray-600 hover:text-black"
>
  {speaking ? "⏹️" : "🔊"}
</button>

  )}

</div>

            </div>
          ))}

          {loading && (
            <div className="text-gray-500 text-sm">
              FinSakhi is thinking...
            </div>
          )}

        </div>

        {listening && (
          <div className="text-sm text-gray-500 mb-2">
            🎤 Listening...
          </div>
        )}

        <div className="flex gap-2 items-center">

          <button
            onClick={() => {
              if (listening) stopAssistant();
              else startListening();
            }}
            className={`px-3 py-2 rounded-xl ${
              listening ? "bg-red-500 text-white" : "bg-gray-200"
            }`}
          >
            🎤
          </button>

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a financial question..."
            className="flex-1 border rounded-xl px-3 py-2"
            onKeyDown={(e) => {
              if (e.key === "Enter") askGemini();
            }}
          />

          <button
            onClick={askGemini}
            className="bg-emerald-600 text-white px-4 py-2 rounded-xl"
          >
            Ask
          </button>

        </div>

      </div>
    </div>
  );
}