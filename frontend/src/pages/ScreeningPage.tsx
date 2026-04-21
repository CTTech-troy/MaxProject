import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCheck,
  ChevronRight,
  Mic,
  MicOff,
  Phone,
  Send,
  Stethoscope,
  X,
} from 'lucide-react';

// ── Types ──────────────────────────────────────────────────────────────────
type ChatRole = 'doctor' | 'user';
type MessageStatus = 'sent' | 'delivered' | 'read';

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: Date;
  status?: MessageStatus;
};

type FinalResult = {
  summary: string;
  possibleConcern: string;
  urgencyScore: number;
  recommendation: string;
  reason: string;
  emergency: boolean;
  emergencyNumber: string | null;
};

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

// ── Utilities ──────────────────────────────────────────────────────────────
function getDelay(message: string, urgent: boolean): number {
  if (urgent) return 300 + Math.random() * 400;
  const len = message.length;
  if (len < 80) return 800 + Math.random() * 700;
  if (len < 200) return 1400 + Math.random() * 900;
  return 2200 + Math.random() * 1000;
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function todayLabel() {
  return new Date().toLocaleDateString([], {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

// ── DeliveryMark ───────────────────────────────────────────────────────────
function DeliveryMark({ status }: { status?: MessageStatus }) {
  if (!status) return null;
  const cls =
    status === 'read'
      ? 'text-teal-200'
      : status === 'delivered'
      ? 'text-white/65'
      : 'text-white/35';
  return <CheckCheck className={`w-3.5 h-3.5 shrink-0 ${cls}`} />;
}

// ── TypingBubble ───────────────────────────────────────────────────────────
function TypingBubble() {
  return (
    <div className="flex items-end gap-2 chat-message-in">
      <DoctorAvatar />
      <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3.5 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span className="typing-dot" />
          <span className="typing-dot" style={{ animationDelay: '0.18s' }} />
          <span className="typing-dot" style={{ animationDelay: '0.36s' }} />
        </div>
      </div>
    </div>
  );
}

// ── DoctorAvatar ───────────────────────────────────────────────────────────
function DoctorAvatar() {
  return (
    <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center shrink-0 mb-0.5">
      <Stethoscope className="w-4 h-4 text-teal-600" />
    </div>
  );
}

// ── UrgencyBar ─────────────────────────────────────────────────────────────
function UrgencyBar({ score }: { score: number }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setWidth(score));
    return () => cancelAnimationFrame(id);
  }, [score]);

  const { bar, label, bg, txt } =
    score >= 80
      ? { bar: 'bg-red-500', label: 'Emergency', bg: 'bg-red-50', txt: 'text-red-600' }
      : score >= 61
      ? { bar: 'bg-orange-400', label: 'High', bg: 'bg-orange-50', txt: 'text-orange-600' }
      : score >= 31
      ? { bar: 'bg-yellow-400', label: 'Moderate', bg: 'bg-yellow-50', txt: 'text-yellow-600' }
      : { bar: 'bg-green-400', label: 'Low', bg: 'bg-green-50', txt: 'text-green-600' };

  return (
    <div className={`${bg} rounded-xl p-3.5`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
          Urgency
        </span>
        <span className={`text-xs font-bold ${txt} px-2 py-0.5 bg-white rounded-full border border-current/20`}>
          {label} · {score}/100
        </span>
      </div>
      <div className="h-2 bg-white/70 rounded-full overflow-hidden">
        <div
          className={`h-full ${bar} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

// ── ResultCard ─────────────────────────────────────────────────────────────
function ResultCard({ result }: { result: FinalResult }) {
  if (result.emergency) {
    return (
      <div className="rounded-2xl overflow-hidden border border-red-200 shadow-lg shadow-red-100/60 chat-message-in">
        <div className="bg-red-600 px-4 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">Emergency — Act Now</p>
            <p className="text-red-100 text-[11px] mt-0.5">Your symptoms may need immediate attention</p>
          </div>
        </div>
        <div className="bg-white p-4 space-y-3">
          <p className="text-sm text-slate-700 leading-relaxed">{result.recommendation}</p>
          {result.reason && (
            <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
              {result.reason}
            </p>
          )}
          {result.emergencyNumber && (
            <a
              href={`tel:${result.emergencyNumber}`}
              className="flex items-center justify-center gap-2.5 w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white rounded-xl py-3.5 text-sm font-bold transition-all shadow-md shadow-red-200"
            >
              <Phone className="w-4 h-4" />
              Call {result.emergencyNumber} — Emergency
            </a>
          )}
          <p className="text-[10px] text-slate-400 text-center">
            This is a pre-screening tool, not a medical diagnosis.
          </p>
        </div>
      </div>
    );
  }

  const chips = result.summary
    ? result.summary.split(', ').filter(Boolean)
    : [];

  const { ctaLabel, ctaColor } =
    result.urgencyScore >= 61
      ? { ctaLabel: 'See a Doctor Today', ctaColor: 'bg-orange-500 hover:bg-orange-600 shadow-orange-100' }
      : result.urgencyScore >= 31
      ? { ctaLabel: 'Schedule a Doctor Visit', ctaColor: 'bg-teal-600 hover:bg-teal-700 shadow-teal-100' }
      : { ctaLabel: 'Monitor at Home', ctaColor: 'bg-green-600 hover:bg-green-700 shadow-green-100' };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg shadow-slate-100/60 chat-message-in">
      <div className="bg-gradient-to-r from-teal-600 to-teal-500 px-4 py-3.5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center shrink-0">
          <Stethoscope className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="text-white font-bold text-sm">Screening Complete</p>
          <p className="text-teal-100 text-[11px] mt-0.5">Your pre-assessment summary</p>
        </div>
      </div>

      <div className="bg-white p-4 space-y-4">
        {chips.length > 0 && (
          <div>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2">
              Symptoms Reported
            </p>
            <div className="flex flex-wrap gap-1.5">
              {chips.map((s, i) => (
                <span
                  key={i}
                  className="text-xs bg-teal-50 text-teal-700 border border-teal-200 rounded-full px-2.5 py-0.5 font-medium capitalize"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {result.possibleConcern && result.possibleConcern !== 'general symptom concern' && (
          <div className="bg-slate-50 rounded-xl p-3.5">
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">
              Possible Concern
            </p>
            <p className="text-sm text-slate-700 font-medium leading-snug">{result.possibleConcern}</p>
          </div>
        )}

        <UrgencyBar score={result.urgencyScore} />

        <div>
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1.5">
            Recommendation
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">{result.recommendation}</p>
        </div>

        {result.reason && (
          <div className="border-t border-slate-100 pt-3.5">
            <p className="text-xs text-slate-500 leading-relaxed">{result.reason}</p>
          </div>
        )}

        <button
          className={`w-full flex items-center justify-center gap-2 ${ctaColor} text-white rounded-xl py-3.5 text-sm font-semibold transition-all shadow-md active:scale-[0.98]`}
        >
          {ctaLabel}
          <ChevronRight className="w-4 h-4" />
        </button>

        <p className="text-[10px] text-slate-400 text-center">
          This is a pre-screening tool, not a medical diagnosis.
        </p>
      </div>
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────
export function ScreeningPage() {
  const [sessionId, setSessionId] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [initializing, setInitializing] = useState(true);
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);
  const [result, setResult] = useState<FinalResult | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef('');

  const speechOk = useMemo(
    () =>
      typeof window !== 'undefined' &&
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window),
    []
  );

  // Auto-scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, result]);

  // Start session
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/screening/session`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ language: 'en' }),
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.error || 'Failed to start session');

        setSessionId(data.sessionId);
        await sleep(getDelay(data.message, false));
        setInitializing(false);
        setMessages([
          { id: 'doctor-0', role: 'doctor', content: data.message, timestamp: new Date() },
        ]);
      } catch (err) {
        setInitializing(false);
        setError(err instanceof Error ? err.message : 'Unable to start. Please refresh.');
      }
    })();
  }, []);

  const markRead = () =>
    setMessages((prev) =>
      prev.map((m) =>
        m.role === 'user' && m.status !== 'read' ? { ...m, status: 'read' as const } : m
      )
    );

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  };

  const sendMessage = async (text: string) => {
    const content = text.trim();
    if (!content || !sessionId || isTyping || completed) return;

    const msgId = `u-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      { id: msgId, role: 'user', content, timestamp: new Date(), status: 'sent' },
    ]);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    setIsTyping(true);
    setError('');

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId && m.status === 'sent' ? { ...m, status: 'delivered' as const } : m
        )
      );
    }, 450);

    try {
      const res = await fetch(`${API_BASE}/screening/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, message: content }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Unable to process message');

      const urgent = Boolean(data.emergency) || (data.urgencyScore ?? 0) >= 80;
      await sleep(getDelay(data.doctorMessage || '', urgent));

      setIsTyping(false);
      markRead();
      setMessages((prev) => [
        ...prev,
        { id: `d-${Date.now()}`, role: 'doctor', content: data.doctorMessage, timestamp: new Date() },
      ]);

      if (data.completed) {
        setCompleted(true);
        setResult({
          summary: data.summary || '',
          possibleConcern: data.possibleConcern || '',
          urgencyScore: data.urgencyScore || 0,
          recommendation: data.recommendation || '',
          reason: data.reason || '',
          emergency: Boolean(data.emergency),
          emergencyNumber: data.emergencyNumber || null,
        });
      }
    } catch (err) {
      setIsTyping(false);
      setError(err instanceof Error ? err.message : 'Unable to send. Please try again.');
    }
  };

  const startRecording = () => {
    if (!speechOk) return;
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    recognitionRef.current = rec;
    transcriptRef.current = '';

    rec.onstart = () => setIsRecording(true);
    rec.onresult = (e: any) => {
      const t = Array.from(e.results as SpeechRecognitionResultList)
        .map((r: SpeechRecognitionResult) => r[0].transcript)
        .join('');
      transcriptRef.current = t;
      setInput(t);
      resizeTextarea();
    };
    rec.onerror = () => {
      setIsRecording(false);
      transcriptRef.current = '';
    };
    rec.onend = () => setIsRecording(false);
    rec.start();
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
  };

  return (
    // Fills the viewport exactly below the fixed 4rem navbar — no overflow into footer
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto bg-white md:border-x md:border-slate-200 md:shadow-sm">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="shrink-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3">
        <div className="relative shrink-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-sm shadow-teal-200">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-white" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="font-semibold text-slate-900 text-sm leading-tight">AI Symptom Doctor</p>
          <p className="text-xs truncate mt-px transition-colors duration-200">
            {isTyping ? (
              <span className="text-teal-500 font-medium">Typing…</span>
            ) : initializing ? (
              <span className="text-slate-400">Connecting…</span>
            ) : (
              <span className="text-green-500">● Online · Completely private</span>
            )}
          </p>
        </div>

        <span className="shrink-0 text-[10px] font-semibold bg-teal-50 text-teal-600 border border-teal-200 rounded-full px-2.5 py-1">
          Free
        </span>
      </div>

      {/* ── Messages ───────────────────────────────────────────────────── */}
      <div className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-4 py-4 space-y-3 bg-slate-50/50">

        {/* Date separator */}
        <div className="flex justify-center py-1">
          <span className="text-[10px] font-medium text-slate-400 bg-slate-200/50 rounded-full px-3 py-1">
            Today · {todayLabel()}
          </span>
        </div>

        {/* Session initializing */}
        {initializing && <TypingBubble />}

        {/* All messages */}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-end gap-2 chat-message-in ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {msg.role === 'doctor' && <DoctorAvatar />}

            <div
              className={`flex flex-col gap-1 min-w-0 max-w-[80%] sm:max-w-[72%] ${
                msg.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`px-4 py-2.5 text-[15px] leading-relaxed shadow-sm break-words whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-teal-600 text-white rounded-2xl rounded-br-sm'
                    : 'bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-bl-sm'
                }`}
              >
                {msg.content}
              </div>

              <div className={`flex items-center gap-1.5 px-1 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <span className="text-[10px] text-slate-400 leading-none">{formatTime(msg.timestamp)}</span>
                {msg.role === 'user' && <DeliveryMark status={msg.status} />}
              </div>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && <TypingBubble />}

        {/* Result card */}
        {result && <ResultCard result={result} />}

        {/* Error pill */}
        {error && (
          <div className="flex justify-center chat-message-in">
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-2.5 max-w-sm shadow-sm">
              <X className="w-3.5 h-3.5 shrink-0" />
              <p className="text-xs leading-snug">{error}</p>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* ── Input bar ──────────────────────────────────────────────────── */}
      <div className="shrink-0 bg-white border-t border-slate-200 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom,0.5rem))] sm:px-4 sm:py-3">
        {completed ? (
          <button
            onClick={() => window.location.reload()}
            className="w-full py-3.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 active:scale-[0.98] rounded-2xl transition-all shadow-sm shadow-teal-200"
          >
            Start New Screening
          </button>
        ) : (
          <div className="flex items-end gap-2">
            {/* Mic */}
            {speechOk && (
              <button
                onPointerDown={startRecording}
                onPointerUp={stopRecording}
                onPointerLeave={stopRecording}
                disabled={isTyping || initializing}
                aria-label={isRecording ? 'Stop recording' : 'Hold to speak'}
                className={`shrink-0 w-11 h-11 flex items-center justify-center rounded-2xl transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed ${
                  isRecording
                    ? 'bg-red-500 text-white recording-pulse'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            )}

            {/* Textarea */}
            <div className="relative flex-1 min-w-0">
              {isRecording && (
                <div className="absolute inset-0 rounded-2xl border-2 border-red-400 pointer-events-none animate-pulse" />
              )}
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  resizeTextarea();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                placeholder={
                  isRecording ? 'Listening…' : 'Describe your symptoms…'
                }
                disabled={isTyping || initializing}
                rows={1}
                className="block w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 text-[15px] text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 disabled:opacity-50 disabled:cursor-not-allowed resize-none min-h-[44px] max-h-[120px] leading-relaxed transition-all"
              />
            </div>

            {/* Send */}
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || isTyping || initializing}
              aria-label="Send"
              className="shrink-0 w-11 h-11 flex items-center justify-center bg-teal-600 hover:bg-teal-700 active:scale-95 text-white rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm shadow-teal-200"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
