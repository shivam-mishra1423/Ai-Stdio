"use client";
import { useState } from "react";

const FEATURES = [
  { id: "chat", label: "AI Chat", icon: "💬", desc: "Claude se baat karo" },
  { id: "summarize", label: "Summarizer", icon: "📝", desc: "Koi bhi text summarize karo" },
  { id: "translate", label: "Translator", icon: "🌐", desc: "Hindi ↔ English translate karo" },
  { id: "code", label: "Code Helper", icon: "💻", desc: "Code likhwao ya fix karo" },
  { id: "image", label: "Image Describer", icon: "🖼️", desc: "Image ka description nikalo" },
];

export default function Home() {
  const [active, setActive] = useState("chat");
  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white" style={{fontFamily:"'Segoe UI', sans-serif"}}>
      <header className="border-b border-white/10 px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">✦</span>
        <span className="text-xl font-bold tracking-tight">AI Studio</span>
        <span className="ml-auto text-xs text-white/40 border border-white/10 px-2 py-1 rounded-full">Powered by Claude</span>
      </header>
      <div className="flex" style={{height:"calc(100vh - 65px)"}}>
        <aside className="w-56 border-r border-white/10 p-3 flex flex-col gap-1">
          {FEATURES.map((f) => (
            <button key={f.id} onClick={() => setActive(f.id)}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all ${active===f.id?"bg-indigo-600/80 text-white":"text-white/50 hover:bg-white/5 hover:text-white"}`}>
              <span className="text-lg">{f.icon}</span>
              <div><div className="text-sm font-medium">{f.label}</div><div className="text-xs opacity-60">{f.desc}</div></div>
            </button>
          ))}
        </aside>
        <section className="flex-1 overflow-hidden">
          {active==="chat" && <ChatFeature />}
          {active==="summarize" && <SummarizeFeature />}
          {active==="translate" && <TranslateFeature />}
          {active==="code" && <CodeFeature />}
          {active==="image" && <ImageDescriberFeature />}
        </section>
      </div>
    </main>
  );
}

function ChatFeature() {
  const [msgs, setMsgs] = useState<{role:string;text:string}[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  async function send() {
    if (!input.trim()) return;
    const userMsg = {role:"user",text:input};
    setMsgs(m=>[...m,userMsg]);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:[...msgs,userMsg].map(m=>({role:m.role,content:m.text}))})});
    const data = await res.json();
    setMsgs(m=>[...m,{role:"assistant",text:data.reply}]);
    setLoading(false);
  }
  return (
    <div className="flex flex-col h-full p-4 gap-4">
      <h2 className="text-lg font-semibold">💬 AI Chat</h2>
      <div className="flex-1 overflow-y-auto space-y-3 bg-white/3 rounded-2xl p-4">
        {msgs.length===0&&<p className="text-white/30 text-sm text-center mt-10">Koi bhi sawaal puchho…</p>}
        {msgs.map((m,i)=>(
          <div key={i} className={`flex ${m.role==="user"?"justify-end":"justify-start"}`}>
            <div className={`max-w-xs px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap ${m.role==="user"?"bg-indigo-600":"bg-white/10"}`}>{m.text}</div>
          </div>
        ))}
        {loading&&<div className="text-white/40 text-sm animate-pulse">AI likh raha hai…</div>}
      </div>
      <div className="flex gap-2">
        <input className="flex-1 bg-white/8 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500" placeholder="Message likho…" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} />
        <button onClick={send} className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl text-sm font-medium transition">Bhejo</button>
      </div>
    </div>
  );
}

function SummarizeFeature() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  async function summarize() {
    if (!text.trim()) return;
    setLoading(true);
    const res = await fetch("/api/summarize",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text})});
    const data = await res.json();
    setSummary(data.summary);
    setLoading(false);
  }
  return (
    <div className="flex flex-col h-full p-4 gap-4">
      <h2 className="text-lg font-semibold">📝 Text Summarizer</h2>
      <textarea className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none resize-none focus:border-indigo-500" placeholder="Yahan apna text paste karo…" value={text} onChange={e=>setText(e.target.value)} />
      <button onClick={summarize} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-2.5 rounded-xl text-sm font-medium transition">{loading?"Summarize ho raha hai…":"Summarize Karo"}</button>
      {summary&&<div className="bg-white/5 border border-white/10 rounded-2xl p-4"><p className="text-xs text-white/40 mb-2">Summary:</p><p className="text-sm leading-relaxed">{summary}</p></div>}
    </div>
  );
}

function TranslateFeature() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [lang, setLang] = useState<"en"|"hi">("hi");
  const [loading, setLoading] = useState(false);
  async function translate() {
    if (!text.trim()) return;
    setLoading(true);
    const res = await fetch("/api/translate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text,targetLang:lang})});
    const data = await res.json();
    setResult(data.translation);
    setLoading(false);
  }
  return (
    <div className="flex flex-col h-full p-4 gap-4">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-semibold">🌐 Translator</h2>
        <div className="flex gap-2 ml-auto">
          <button onClick={()=>setLang("hi")} className={`px-3 py-1 rounded-lg text-sm ${lang==="hi"?"bg-indigo-600":"bg-white/10"}`}>→ Hindi</button>
          <button onClick={()=>setLang("en")} className={`px-3 py-1 rounded-lg text-sm ${lang==="en"?"bg-indigo-600":"bg-white/10"}`}>→ English</button>
        </div>
      </div>
      <textarea className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none resize-none focus:border-indigo-500" placeholder="Text likho translate karne ke liye…" value={text} onChange={e=>setText(e.target.value)} />
      <button onClick={translate} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-2.5 rounded-xl text-sm font-medium transition">{loading?"Translate ho raha hai…":"Translate Karo"}</button>
      {result&&<div className="bg-white/5 border border-white/10 rounded-2xl p-4"><p className="text-xs text-white/40 mb-2">Translation:</p><p className="text-sm leading-relaxed">{result}</p></div>}
    </div>
  );
}

function CodeFeature() {
  const [prompt, setPrompt] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  async function generate() {
    if (!prompt.trim()) return;
    setLoading(true);
    const res = await fetch("/api/code",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt})});
    const data = await res.json();
    setCode(data.code);
    setLoading(false);
  }
  return (
    <div className="flex flex-col h-full p-4 gap-4">
      <h2 className="text-lg font-semibold">💻 Code Helper</h2>
      <input className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500" placeholder="Code task likho, jaise: Python mein calculator banao, React button component, etc." value={prompt} onChange={e=>setPrompt(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generate()} />
      <button onClick={generate} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-2.5 rounded-xl text-sm font-medium transition">{loading?"Code ban raha hai…":"Code Generate Karo"}</button>
      {code&&<div className="flex-1 overflow-auto bg-[#0d0d1a] border border-white/10 rounded-2xl p-4"><pre className="text-sm text-green-400 whitespace-pre-wrap">{code}</pre></div>}
    </div>
  );
}

function ImageDescriberFeature() {
  const [imageData, setImageData] = useState<string|null>(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  function onFile(e:React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ()=>setImageData(reader.result as string);
    reader.readAsDataURL(file);
    setDescription("");
  }
  async function describe() {
    if (!imageData) return;
    setLoading(true);
    const base64 = imageData.split(",")[1];
    const mediaType = imageData.split(";")[0].split(":")[1];
    const res = await fetch("/api/describe-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({base64,mediaType})});
    const data = await res.json();
    setDescription(data.description);
    setLoading(false);
  }
  return (
    <div className="flex flex-col h-full p-4 gap-4">
      <h2 className="text-lg font-semibold">🖼️ Image Describer</h2>
      <label className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-white/20 rounded-2xl cursor-pointer hover:border-indigo-500 transition relative overflow-hidden min-h-40">
        {imageData?<img src={imageData} alt="preview" className="w-full h-full object-contain rounded-2xl" />:<div className="text-center"><p className="text-4xl mb-2">📷</p><p className="text-sm text-white/40">Click karke image upload karo</p></div>}
        <input type="file" accept="image/*" className="hidden" onChange={onFile} />
      </label>
      {imageData&&<button onClick={describe} disabled={loading} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-2.5 rounded-xl text-sm font-medium transition">{loading?"Dekh raha hai…":"Image Describe Karo"}</button>}
      {description&&<div className="bg-white/5 border border-white/10 rounded-2xl p-4"><p className="text-xs text-white/40 mb-2">AI ka description:</p><p className="text-sm leading-relaxed">{description}</p></div>}
    </div>
  );
}
