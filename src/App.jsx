import React, { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, CheckCircle2, CloudCog, Loader2, Send, Sparkles, UserRound } from "lucide-react";
import axios from "axios";


export default function App() {
    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const scoreItems = useMemo(
        () => [
            { label: "AI 1", score: result?.judge?.solution_1_score ?? 0 },
            { label: "AI 2", score: result?.judge?.solution_2_score ?? 0 },
        ],
        [result],
    );

    // Simulates the sending flow until your backend replaces this function.
    async function handleSubmit() {
        if (!prompt.trim()) return;
        setPrompt('')
        setLoading(true);
        setResult(null);
        const res = await axios.post("https://arena-backend-hn4b.onrender.com/invoke", { problem: prompt });
        if (res.data.success) {
            setResult(res.data.result);
            setLoading(false);

        } else {
            console.log(res)
        }
    }

    return (
        <div className="flex h-screen flex-col overflow-hidden bg-zinc-950 text-zinc-100">
            <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

            <header className="flex-none border-b border-white/10 bg-zinc-950/80 backdrop-blur">
                <div className="mx-auto max-w-[1700px] px-4 py-3 sm:px-6 lg:px-8">

                    <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                        Compare two AI answers and score the better one.
                    </h1>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-zinc-400 sm:text-base">
                        Enter a problem, send it, then show the two model answers and the judge result in a clean dark layout.
                    </p>
                </div>
            </header>

            <main className="min-h-0 flex-1 overflow-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-4">
                <div className="mx-auto grid h-full max-w-[1700px] gap-6 lg:grid-cols-[0.82fr_1.18fr]">
                    <div className="flex min-h-0 flex-col gap-6">
                        <section className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/20 sm:p-5">
                            <div className="mb-3 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-sm font-medium text-white">Problem statement</h2>
                                    <p className="mt-1 text-xs text-zinc-400">Keep this part simple. The backend can replace the demo response later.</p>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-zinc-400">
                                    <UserRound className="h-4 w-4" />
                                    User prompt
                                </div>
                            </div>

                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                rows={6}
                                placeholder="Ask something like: How can I improve my singing vocals?"
                                className="w-full resize-none rounded-2xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-zinc-500/60"
                            />

                            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-xs text-zinc-500">A typing indicator appears while results are loading.</p>
                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    disabled={loading || !prompt.trim()}
                                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                    {loading ? "Analyzing..." : "Send for comparison"}
                                </button>
                            </div>
                        </section>

                        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-sm font-medium text-white">How it works</h2>
                                    <p className="mt-1 text-xs text-zinc-400">One prompt goes to two AIs, then a judge compares them.</p>
                                </div>
                                <div className="rounded-full border border-white/10 bg-zinc-950 px-3 py-1 text-xs text-zinc-400">
                                    3-step pipeline
                                </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-3">
                                {[
                                    { title: "Problem", text: "User submits a question or task." },
                                    { title: "Two answers", text: "AI 1 and AI 2 return separate solutions." },
                                    { title: "Judge", text: "A third model scores both and explains why." },
                                ].map((step) => (
                                    <div key={step.title} className="rounded-2xl border border-white/10 bg-zinc-950 p-4">
                                        <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">{step.title}</div>
                                        <p className="mt-2 text-sm leading-6 text-zinc-300">{step.text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex min-h-0 flex-col overflow-hidden">
                        {loading ? (
                            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-zinc-950 text-zinc-200">
                                        <Bot className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-white">Working on it</p>
                                        <p className="text-xs text-zinc-400">The two model outputs are arriving, then the judge will score them.</p>
                                    </div>
                                </div>

                                <div className="mt-5 flex items-center gap-2 text-zinc-300">
                                    <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-zinc-300 [animation-delay:-0.3s]" />
                                    <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-zinc-300 [animation-delay:-0.15s]" />
                                    <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-zinc-300" />
                                    <span className="ml-2 text-sm text-zinc-400">Typing response...</span>
                                </div>
                            </div>
                        ) : result ? (
                            <div className="scrollbar-hide flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto pr-1">
                                <div className="grid min-h-0 gap-4 lg:grid-cols-2">
                                    <article className="flex min-h-0  flex-col rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/15">
                                        <div className=" flex items-start  justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-zinc-950 text-zinc-200">
                                                    <Bot className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <h3 className="text-sm font-medium text-white">AI 1</h3>
                                                    <p className="text-xs text-zinc-400">Model response</p>
                                                </div>
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-zinc-950 px-3 py-2 text-right">
                                                <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Score</div>
                                                <div className="text-lg font-semibold text-white">{result.judge.solution_1_score}/10</div>
                                            </div>
                                        </div>

                                        <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto pr-2 text-sm leading-6">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    p: ({ children }) => <p className="mb-3 text-zinc-300 last:mb-0">{children}</p>,
                                                    li: ({ children }) => <li className="ml-4 list-disc text-zinc-300">{children}</li>,
                                                    h1: ({ children }) => <h1 className="mt-4 text-base font-semibold text-white">{children}</h1>,
                                                    h2: ({ children }) => <h2 className="mt-4 text-base font-semibold text-white">{children}</h2>,
                                                    h3: ({ children }) => <h3 className="mt-4 text-sm font-semibold text-white">{children}</h3>,
                                                    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                                                    a: ({ href, children }) => (
                                                        <a href={href} target="_blank" rel="noreferrer" className="text-zinc-200 underline decoration-zinc-500 underline-offset-4 hover:text-white">
                                                            {children}
                                                        </a>
                                                    ),
                                                    table: ({ children }) => (
                                                        <div className="my-4 overflow-x-auto rounded-2xl border border-white/10">
                                                            <table className="w-full border-collapse text-left text-sm text-zinc-300">{children}</table>
                                                        </div>
                                                    ),
                                                    th: ({ children }) => <th className="border-b border-white/10 bg-zinc-900 px-3 py-2 font-medium text-white">{children}</th>,
                                                    td: ({ children }) => <td className="border-b border-white/10 px-3 py-2 align-top">{children}</td>,
                                                    hr: () => <hr className="my-4 border-white/10" />,
                                                }}
                                            >
                                                {result.solution_1}
                                            </ReactMarkdown>
                                        </div>
                                    </article>

                                    <article className="flex min-h-0 flex-col rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/15">
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-zinc-950 text-zinc-200">
                                                    <Bot className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <h3 className="text-sm font-medium text-white">AI 2</h3>
                                                    <p className="text-xs text-zinc-400">Model response</p>
                                                </div>
                                            </div>

                                            <div className="rounded-2xl border border-white/10 bg-zinc-950 px-3 py-2 text-right">
                                                <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Score</div>
                                                <div className="text-lg font-semibold text-white">{result.judge.solution_2_score}/10</div>
                                            </div>
                                        </div>

                                        <div className="scrollbar-hide min-h-0 flex-1 overflow-y-auto pr-2 text-sm leading-6">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    p: ({ children }) => <p className="mb-3 text-zinc-300 last:mb-0">{children}</p>,
                                                    li: ({ children }) => <li className="ml-4 list-disc text-zinc-300">{children}</li>,
                                                    h1: ({ children }) => <h1 className="mt-4 text-base font-semibold text-white">{children}</h1>,
                                                    h2: ({ children }) => <h2 className="mt-4 text-base font-semibold text-white">{children}</h2>,
                                                    h3: ({ children }) => <h3 className="mt-4 text-sm font-semibold text-white">{children}</h3>,
                                                    strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                                                    a: ({ href, children }) => (
                                                        <a href={href} target="_blank" rel="noreferrer" className="text-zinc-200 underline decoration-zinc-500 underline-offset-4 hover:text-white">
                                                            {children}
                                                        </a>
                                                    ),
                                                    table: ({ children }) => (
                                                        <div className="my-4 overflow-x-auto rounded-2xl border border-white/10">
                                                            <table className="w-full border-collapse text-left text-sm text-zinc-300">{children}</table>
                                                        </div>
                                                    ),
                                                    th: ({ children }) => <th className="border-b border-white/10 bg-zinc-900 px-3 py-2 font-medium text-white">{children}</th>,
                                                    td: ({ children }) => <td className="border-b border-white/10 px-3 py-2 align-top">{children}</td>,
                                                    hr: () => <hr className="my-4 border-white/10" />,
                                                }}
                                            >
                                                {result.solution_2}
                                            </ReactMarkdown>
                                        </div>
                                    </article>
                                </div>

                                <article className="flex min-h-80 flex-col rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg shadow-black/15">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-zinc-950 text-zinc-200">
                                            <CheckCircle2 className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-medium text-white">Judge verdict</h3>
                                            <p className="text-xs text-zinc-400">Scores and reasoning from the third model</p>
                                        </div>
                                    </div>

                                    <div className="grid gap-3  sm:grid-cols-2">
                                        {scoreItems.map((item) => (
                                            <div key={item.label} className="rounded-2xl border border-white/10 bg-zinc-950 p-4">
                                                <div className="text-xs uppercase tracking-[0.2em] text-zinc-500">{item.label}</div>
                                                <div className="mt-1 text-2xl font-semibold text-white">{item.score}/10</div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="scrollbar-hide mt-1 min-h-0 flex-1 overflow-y-auto pr-2 text-sm leading-6 text-zinc-300">
                                        <div>
                                            <div className="mb-1 text-xs uppercase tracking-[0.2em] text-zinc-500">{result.judge.solution_1_score > result.judge.solution_2_score ? "Why AI 1 scored higher" : "Why AI 2 scored higher"}</div>
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.judge.solution_1_reasoning}</ReactMarkdown>
                                        </div>
                                        <div className="mt-1">
                                            <div className="mb-1 text-xs uppercase tracking-[0.2em] text-zinc-500">{result.judge.solution_2_score > result.judge.solution_1_score ? "Why AI 2 scored higher" : "Why AI 1 scored higher"}s</div>
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>{result.judge.solution_2_reasoning}</ReactMarkdown>
                                        </div>
                                    </div>
                                </article>
                            </div>
                        ) : (
                            <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-center text-sm text-zinc-400">
                                Submit a prompt to see the responses and the judge output here.
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
