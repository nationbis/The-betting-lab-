"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, BarChart3, Bookmark, CalendarDays, ChevronRight, CircleHelp, FlaskConical, LayoutDashboard, LogIn, LogOut, Search, ShieldCheck, Sparkles, Trophy, UserRound, X } from "lucide-react";
import { supabase } from "@/lib/supabase";

type Tab = "Overview" | "Games & Odds" | "Player Props" | "My Research" | "Membership";
type SavedItem = { id: string; title: string; notes: string | null; created_at: string };

const tabs: { name: Tab; icon: typeof LayoutDashboard }[] = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Games & Odds", icon: Trophy },
  { name: "Player Props", icon: Activity },
  { name: "My Research", icon: Bookmark },
  { name: "Membership", icon: BarChart3 },
];

export default function Home() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedItem[]>([]);
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");

  const configured = Boolean(supabase);
  const filteredSaved = useMemo(() => saved.filter(x => `${x.title} ${x.notes ?? ""}`.toLowerCase().includes(search.toLowerCase())), [saved, search]);

  async function loadSaved() {
    if (!supabase) return;
    const { data, error } = await supabase.from("saved_research").select("id,title,notes,created_at").order("created_at", { ascending: false });
    if (error) setMessage(error.message);
    else setSaved((data ?? []) as SavedItem[]);
  }

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUserEmail(data.session?.user.email ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? null);
      if (session) void loadSaved(); else setSaved([]);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => { if (userEmail) void loadSaved(); }, [userEmail]);

  async function authenticate(mode: "signin" | "signup") {
    if (!supabase) return;
    setBusy(true); setMessage("");
    const result = mode === "signin"
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });
    setBusy(false);
    if (result.error) setMessage(result.error.message);
    else setMessage(mode === "signup" ? "Account request submitted. Check your email if confirmation is enabled." : "Signed in.");
  }

  async function addResearch() {
    if (!supabase || !title.trim()) return;
    setBusy(true); setMessage("");
    const { error } = await supabase.from("saved_research").insert({ title: title.trim(), notes: notes.trim() || null });
    setBusy(false);
    if (error) setMessage(error.message);
    else { setTitle(""); setNotes(""); setMessage("Research saved."); await loadSaved(); }
  }

  async function removeResearch(id: string) {
    if (!supabase) return;
    const { error } = await supabase.from("saved_research").delete().eq("id", id);
    if (error) setMessage(error.message); else await loadSaved();
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut(); setMessage("Signed out.");
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><FlaskConical size={21}/></div><div><b>THE BETTING LAB</b><span>SPORTS RESEARCH</span></div></div>
        <div className="nav-label">WORKSPACE</div>
        <nav>{tabs.map(({name, icon: Icon}) => <button key={name} onClick={() => setTab(name)} className={`nav-item ${tab === name ? "active" : ""}`}><Icon size={18}/><span>{name}</span>{tab === name && <ChevronRight size={15} className="nav-arrow"/>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="responsible"><ShieldCheck size={17}/><div><b>Research, not guarantees</b><span>Use data responsibly. No pick is certain.</span></div></div><span className="version">THE BETTING LAB · BETA</span></div>
      </aside>

      <section className="main">
        <header className="topbar"><div className="mobile-brand"><FlaskConical size={20}/> THE BETTING LAB</div><div className="crumb">Workspace <span>/</span> {tab}</div><div className="top-actions">{userEmail ? <><span className="user-pill"><UserRound size={15}/>{userEmail}</span><button className="icon-btn" onClick={signOut} title="Sign out"><LogOut size={17}/></button></> : <button className="login-top" onClick={() => setTab("Membership")}><LogIn size={16}/> Sign in</button>}</div></header>

        <div className="content">
          {tab === "Overview" && <>
            <div className="eyebrow"><span className="live-dot"/> RESEARCH WORKSPACE</div>
            <div className="hero-row"><div><h1>Make your next move<br/><em>an informed one.</em></h1><p className="subhead">A smarter workspace for sports research, market comparison, and tracking your analysis.</p></div><div className="hero-icon"><FlaskConical size={54}/><span>DATA · CONTEXT · DISCIPLINE</span></div></div>
            <div className="status-banner"><div className="status-icon"><Activity size={19}/></div><div><b>Foundation is ready. Live data is the next connection.</b><p>This build connects to your Supabase project. Odds, player props, and AI analysis remain disabled until their data providers and server-side services are configured.</p></div><span className="status-tag">BETA</span></div>
            <div className="section-head"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Research tools</h2></div></div>
            <div className="tool-grid">
              <button className="tool-card" onClick={() => setTab("Games & Odds")}><div className="tool-icon lime"><CalendarDays/></div><b>Games & odds</b><p>Upcoming matchups and market comparisons.</p><span>Explore workspace <ChevronRight size={15}/></span></button>
              <button className="tool-card" onClick={() => setTab("Player Props")}><div className="tool-icon purple"><Activity/></div><b>Player prop lab</b><p>Analyze player markets when data is connected.</p><span>Explore workspace <ChevronRight size={15}/></span></button>
              <button className="tool-card" onClick={() => setTab("My Research")}><div className="tool-icon blue"><Bookmark/></div><b>Saved research</b><p>Keep your notes and track your thinking.</p><span>Open saved research <ChevronRight size={15}/></span></button>
            </div>
            <div className="lower-grid"><div className="panel"><div className="panel-title"><div><span className="eyebrow">DATA STATUS</span><h3>Connection checklist</h3></div><CircleHelp size={18}/></div><div className="check-row"><span className="check good">✓</span><div><b>Supabase project</b><small>Database connection configured through environment variables.</small></div><span className="state good-text">CONFIGURED</span></div><div className="check-row"><span className="check pending">○</span><div><b>Live odds provider</b><small>Provider API key and scheduled ingestion are not configured.</small></div><span className="state">PENDING</span></div><div className="check-row"><span className="check pending">○</span><div><b>AI analysis service</b><small>Server-side model integration and usage controls are pending.</small></div><span className="state">PENDING</span></div></div><div className="panel quote-panel"><Sparkles size={20}/><h3>Process over promises.</h3><p>Every research item should be timestamped, sourced, and measured against its eventual outcome. The goal is better decisions—not guaranteed wins.</p></div></div>
          </>}

          {tab === "Games & Odds" && <PageTitle eyebrow="SPORTS CENTER" title="Games & odds" desc="A unified view of schedules and betting markets."/>}
          {tab === "Player Props" && <PageTitle eyebrow="PLAYER PROP ANALYZER" title="Find the context behind the number." desc="Compare player performance, role, matchup, availability, and market movement once verified data feeds are connected."/>}
          {(tab === "Games & Odds" || tab === "Player Props") && <div className="empty-state"><div className="empty-icon"><Activity size={28}/></div><h3>Live data is not connected yet</h3><p>We have intentionally left this area empty rather than display invented odds, player statistics, or projections. Connect a licensed data provider and ingestion service to activate it.</p><span className="state">WAITING FOR DATA SOURCE</span></div>}

          {tab === "My Research" && <><PageTitle eyebrow="PERSONAL WORKSPACE" title="My research" desc="Save your analysis and keep a record of what you were thinking."/><div className="panel research-form"><h3>Save a research note</h3><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Example: Knicks vs. Celtics — matchup notes"/><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Add your reasoning, source links, market, or assumptions..."/><button className="primary-btn" disabled={!userEmail || !title.trim() || busy} onClick={addResearch}>{busy ? "Saving..." : "Save research"}</button>{!userEmail && <small>Sign in from Membership to save notes to your account.</small>}</div><div className="saved-head"><h3>Saved items <span>{saved.length}</span></h3><div className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search your notes"/></div></div>{filteredSaved.length ? <div className="saved-list">{filteredSaved.map(item=><article className="saved-item" key={item.id}><div><b>{item.title}</b><p>{item.notes || "No additional notes."}</p><small>{new Date(item.created_at).toLocaleString()}</small></div><button className="icon-btn" onClick={()=>removeResearch(item.id)} title="Delete note"><X size={17}/></button></article>)}</div> : <div className="empty-state compact"><Bookmark size={26}/><h3>No saved research yet</h3><p>Your saved notes will appear here after you sign in and create one.</p></div>}</>}

          {tab === "Membership" && <><PageTitle eyebrow="MEMBERSHIP" title="Choose your research depth." desc="Plans are displayed for product planning only. Checkout is not enabled in this beta."/><div className="plans"><Plan name="Free" price="$0" period="forever" features={["Scores and schedules (when connected)","Limited research saves","Basic sports data"]}/><Plan name="Premium" price="$19.99" period="per month" featured features={["Expanded player and team research","Odds comparison tools","Saved research history","AI-assisted matchup summaries"]}/><Plan name="Pro" price="$39.99" period="per month" features={["Everything in Premium","Advanced market and line movement tools","Parlay correlation research","Performance and ROI tracking"]}/></div><div className="panel auth-panel"><div><span className="eyebrow">ACCOUNT ACCESS</span><h3>{userEmail ? "You're signed in" : "Create your research account"}</h3><p>{userEmail ? `Signed in as ${userEmail}` : "Use your email to save research across sessions."}</p></div>{!userEmail && <div className="auth-fields"><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address"/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (minimum 6 characters)"/><div className="auth-buttons"><button className="primary-btn" disabled={!configured || busy || !email || password.length<6} onClick={()=>authenticate("signin")}>Sign in</button><button className="secondary-btn" disabled={!configured || busy || !email || password.length<6} onClick={()=>authenticate("signup")}>Create account</button></div>{!configured && <small className="error">Supabase environment variables are missing. Add them in Vercel before deploying.</small>}</div>}</div></>}
          {message && <div className="message">{message}</div>}
          <footer><span>© {new Date().getFullYear()} THE BETTING LAB</span><span>For informational and entertainment purposes only. No outcomes are guaranteed. Bet responsibly.</span></footer>
        </div>
      </section>
    </main>
  );
}

function PageTitle({eyebrow,title,desc}:{eyebrow:string;title:string;desc:string}) {
  return <div className="page-title"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div>;
}
function Plan({name,price,period,features,featured=false}:{name:string;price:string;period:string;features:string[];featured?:boolean}) {
  return <div className={`plan ${featured ? "featured" : ""}`}>{featured && <span className="popular">MOST POPULAR</span>}<h3>{name}</h3><div className="price">{price}<small>/{period}</small></div><ul>{features.map(f=><li key={f}>✓ {f}</li>)}</ul><span className="plan-note">Coming soon · no checkout</span></div>;
}
