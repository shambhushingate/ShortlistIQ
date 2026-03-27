import { FormEvent, useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { InterviewMessage } from "@/services/types";

const seed: InterviewMessage[] = [
  { id: "1", speaker: "ai", text: "Tell me about a project where you improved system performance." }
];

export function InterviewPage() {
  const [messages, setMessages] = useState(seed);
  const [text, setText] = useState("");
  const [score, setScore] = useState(72);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  function send(e: FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    const response = "Thanks. How did you measure impact and collaborate with stakeholders?";
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), speaker: "candidate", text },
      { id: String(Date.now() + 1), speaker: "ai", text: response }
    ]);
    setText("");
    setScore((s) => Math.min(98, s + 2));
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <h2 className="mb-4 text-lg font-semibold">AI Interview Chat</h2>
        <div className="mb-4 h-96 space-y-3 overflow-auto rounded-xl bg-slate-100 p-3 dark:bg-slate-800">
          {messages.map((m) => (
            <div key={m.id} className={`max-w-[80%] rounded-xl p-3 text-sm ${m.speaker === "ai" ? "bg-white dark:bg-slate-900" : "ml-auto bg-brand-500 text-white"}`}>
              {m.text}
            </div>
          ))}
        </div>
        <form className="flex gap-2" onSubmit={send}>
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type candidate response..." />
          <Button type="submit">Send</Button>
        </form>
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">Live Evaluation</h2>
        <p className="text-sm text-slate-500">Real-time score</p>
        <p className="text-4xl font-extrabold text-brand-500">{score}</p>
        <div className="mt-4 space-y-2 text-sm">
          <p>Technical: {Math.max(60, score - 5)}</p>
          <p>Communication: {Math.max(65, score - 3)}</p>
        </div>
        <Button variant="outline" className="mt-4 w-full" onClick={() => setVoiceEnabled((v) => !v)}>
          Voice Mode: {voiceEnabled ? "On" : "Off"}
        </Button>
      </Card>
    </div>
  );
}
