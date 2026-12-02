import { useEffect, useState, type FormEvent } from 'react';
import { api } from '../api/client';
import type { ChatMessage } from '../types/eduspark';

const STARTER_PROMPTS = [
  'Explain neural networks in simple words',
  'Give me a 20-minute study plan for Web Development',
  'How do SQL INNER JOIN and LEFT JOIN differ?',
  'Tips to stay calm before an exam',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Hi Aarav! I am your EduSpark AI Study Assistant. Ask me to simplify a tricky topic, build a calm 20-minute study plan, or quiz you on any course.',
};

function buildLocalFallbackReply(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('neural') || lower.includes('ai')) {
    return 'Think of a neural network as layers of tiny decision helpers. Each helper takes numbers in, multiplies them by learned weights, and passes a signal forward. During training, the network checks how far off its guess was and nudges those weights slightly to improve next time.';
  }
  if (lower.includes('sql') || lower.includes('join')) {
    return 'An INNER JOIN returns only rows that match in both tables. A LEFT JOIN keeps every row from the left table and fills unmatched right-table columns with NULL. Try pairing this with our SQL Joins Pocket Sheet in Study Resources!';
  }
  if (lower.includes('plan') || lower.includes('web')) {
    return 'Here is a calm 20-minute session: (1) 5 min reviewing semantic HTML landmarks, (2) 10 min building one responsive card component in React, and (3) 5 min testing yourself with the Web Development Fundamentals quiz.';
  }
  if (lower.includes('calm') || lower.includes('exam')) {
    return 'Break revision into short 20-minute blocks with a 5-minute break between them. Focus on explaining one concept out loud in plain language—if you can teach it simply, you truly understand it.';
  }
  return `Great question about "${prompt}". Start by breaking it into one core definition, one concrete example, and one 3-question checkup in Practice & Quizzes. Ask me if you want a step-by-step walkthrough!`;
}

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void api
      .getAssistantMessages()
      .then((res) => {
        if (!cancelled && res.messages.length > 0) {
          setMessages(res.messages);
        }
      })
      .catch(() => {
        // Keep default welcome message when offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    const optimisticUser: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, optimisticUser]);
    setInput('');
    setSending(true);

    try {
      const res = await api.sendAssistantMessage(trimmed);
      setMessages(res.messages);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now() + 1}`,
          sender: 'assistant',
          text: buildLocalFallbackReply(trimmed),
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    void api
      .resetAssistantMessages()
      .then((res) => setMessages(res.messages))
      .catch(() => {
        // Keep local reset
      });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-soft-lavender px-3 py-1 font-label text-label-sm text-light-primary">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              auto_awesome
            </span>
            AI Study Assistant
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-dark-text lg:text-headline-lg">
            Your Supportive Study Mentor
          </h1>
          <p className="max-w-prose font-body text-body-md text-muted-text">
            Get clear, stress-free explanations and structured study plans tailored to your current
            courses.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex w-fit items-center gap-1.5 rounded-md border border-border-subtle bg-pure-white px-3.5 py-2 font-label text-label-md text-dark-text hover:bg-soft-lavender"
        >
          <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
            refresh
          </span>
          <span>New Chat</span>
        </button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {STARTER_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={sending}
            onClick={() => void sendPrompt(prompt)}
            className="rounded-full border border-border-subtle bg-pure-white px-3.5 py-1.5 font-label text-label-sm text-dark-text transition-colors hover:bg-soft-lavender hover:text-light-primary disabled:opacity-60"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-pure-white shadow-sm">
        <div className="flex max-h-[420px] flex-col gap-4 overflow-y-auto bg-light-surface-container-low p-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[82%] rounded-xl px-4 py-3 font-body text-body-md ${
                  msg.sender === 'user'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-border-subtle bg-pure-white text-dark-text shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 border-t border-border-subtle bg-pure-white p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a study question or request a topic summary..."
            aria-label="Ask AI Study Assistant"
            className="w-full rounded-md border border-border-subtle bg-light-surface-container-low px-4 py-2.5 font-body text-body-md text-dark-text placeholder:text-muted-text focus:border-light-primary focus:ring-2 focus:ring-soft-lavender"
          />
          <button
            type="submit"
            disabled={sending}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary hover:bg-light-secondary disabled:opacity-60"
          >
            <span>{sending ? 'Thinking...' : 'Ask'}</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              send
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
