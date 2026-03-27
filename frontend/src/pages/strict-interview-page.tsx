import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const QUESTIONS = [
  "Describe a project where you solved a complex technical problem under a strict deadline.",
  "How do you prioritize trade-offs when quality and speed conflict?",
  "Explain how you collaborate with cross-functional teams during delivery."
];

export function StrictInterviewPage() {
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [timer, setTimer] = useState(17 * 60);
  const [answer, setAnswer] = useState("");
  const [voiceMode, setVoiceMode] = useState(false);

  useEffect(() => {
    if (!started || done) return;
    const id = window.setInterval(() => setTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => window.clearInterval(id);
  }, [started, done]);

  const mm = String(Math.floor(timer / 60)).padStart(2, "0");
  const ss = String(timer % 60).padStart(2, "0");

  function submit() {
    if (!answer.trim()) return;
    setAnswer("");
    if (qIndex + 1 >= QUESTIONS.length) setDone(true);
    else setQIndex((i) => i + 1);
  }

  if (!started) {
    return (
      <Card>
        <h2 className="text-2xl font-bold">AI Interview Instructions</h2>
        <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-slate-600">
          <li>Formal evaluation environment is active.</li>
          <li>You cannot skip questions.</li>
          <li>Responses are monitored for communication and behavior.</li>
        </ul>
        <Button className="mt-4" onClick={() => setStarted(true)}>Start Interview</Button>
      </Card>
    );
  }

  if (done) return <Card><h2 className="text-2xl font-bold">Interview Completed</h2><p className="mt-2 text-sm text-slate-500">Your responses were submitted for recruiter review.</p></Card>;

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-9">
        <div className="rounded-2xl bg-slate-900 p-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="font-semibold">AI Interview Session - Frontend Engineer - Acme Corp</p>
            <p>Time: {mm}:{ss} | Question {qIndex + 1}/{QUESTIONS.length} | AI Monitoring Active</p>
          </div>
        </div>
        <Card>
          <p className="text-xs font-semibold uppercase text-slate-500">Question</p>
          <h2 className="mt-2 text-2xl font-bold">{QUESTIONS[qIndex]}</h2>
          <p className="mt-2 text-sm text-slate-500">Respond clearly and concisely. Irrelevant responses may impact evaluation.</p>
        </Card>
        <Card>
          <div className="mb-3 flex gap-2">
            <Button variant={voiceMode ? "default" : "outline"} onClick={() => setVoiceMode((v) => !v)}>
              {voiceMode ? "Voice Mode On" : "Voice Mode"}
            </Button>
            {voiceMode && <div className="rounded-xl bg-brand-50 px-3 py-2 text-sm text-brand-600">Listening animation active...</div>}
          </div>
          {!voiceMode && <Input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Type your answer" />}
          <Button className="mt-3" onClick={submit}>Submit Response</Button>
        </Card>
        <Card className="border-amber-300 bg-amber-50">
          <p className="font-semibold text-amber-800">Rules</p>
          <ul className="mt-1 list-disc pl-4 text-sm text-amber-800">
            <li>Cannot skip questions</li>
            <li>Time limited environment</li>
            <li>AI is evaluating responses continuously</li>
          </ul>
        </Card>
      </div>
      <div className="space-y-4 lg:col-span-3">
        <Card>
          <h3 className="font-semibold">AI Monitor Panel</h3>
          <div className="mt-3 space-y-2 text-sm">
            <p className="flex items-center justify-between"><span>Communication analysis</span><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /></p>
            <p className="flex items-center justify-between"><span>Confidence detection</span><span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" /></p>
            <p className="flex items-center justify-between"><span>Behavior tracking</span><span className="h-2 w-2 animate-pulse rounded-full bg-purple-500" /></p>
          </div>
        </Card>
        <Card className="fixed bottom-4 right-4 w-52 lg:static lg:w-auto">
          <p className="text-xs font-semibold uppercase text-slate-500">Camera Active</p>
          <div className="mt-2 h-24 rounded-xl bg-slate-900/90" />
        </Card>
      </div>
    </div>
  );
}
