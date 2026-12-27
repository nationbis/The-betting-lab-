"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, BarChart3, Bell, Bookmark, CalendarDays, Check,
  ChevronDown, CircleHelp, Clock3, Crown, ExternalLink, Eye, Filter,
  Flame, LayoutDashboard, Link2, Menu, Plus, Search, Settings2, Shield,
  SlidersHorizontal, Sparkles, Target, TrendingUp, Trophy, Tv, Wallet,
  X, Zap
} from "lucide-react";

type Sport = "NFL" | "NBA" | "MLB" | "NHL" | "NCAA Football" | "NCAA Basketball" | "Soccer";
type Game = { id: string; sport: Sport; away: string; home: string; time: string; status: string; network: string; note: string };
type Bet = { id: string; sport: Sport; event: string; selection: string; odds: string; stake: string; status: "Open" | "Won" | "Lost" };

const sports: Sport[] = ["NFL", "NBA", "MLB", "NHL", "NCAA Football", "NCAA Basketball", "Soccer"];
const demoGames: Game[] = [
  { id:"g1", sport:"NFL", away:"DAL", home:"PHI", time:"Sun · 3:25 PM", status:"UPCOMING", network:"FOX", note:"NFC East · Week slate" },
  { id:"g2", sport:"NBA", away:"BOS", home:"NYK", time:"Tonight · 7:30 PM", status:"UPCOMING", network:"ESPN", note:"Eastern Conference" },
  { id:"g3", sport:"NHL", away:"EDM", home:"COL", time:"Tonight · 8:00 PM", status:"UPCOMING", network:"ESPN+", note:"Western matchup" },
  { id:"g4", sport:"MLB", away:"LAD", home:"NYY", time:"Tomorrow · 6:10 PM", status:"UPCOMING", network:"MLB.TV", note:"Interleague matchup" },
  { id:"g5", sport:"NCAA Football", away:"OU", home:"TEX", time:"Sat · 2:30 PM", status:"UPCOMING", network:"ABC", note:"College football" },
  { id:"g6", sport:"Soccer", away:"ARS", home:"MCI", time:"Sat · 11:30 AM", status:"UPCOMING", network:"Peacock", note:"League fixture" },
];
const providers = ["YouTube TV","Hulu + Live TV","Fubo","ESPN","Peacock","Prime Video","FOX One","Paramount+","NBA League Pass","MLB.TV","NHL.TV / ESPN+","Other provider"];
const nav = [
  {label:"Workspace",items:[["My Game Day",LayoutDashboard],["Watch Center",Tv],["Live Scores",Activity]]},
  {label:"Research",items:[["Research Lab",Search],["Player Props",Target],["My Bet Tracker",Wallet],["Performance",BarChart3]]},
  {label:"Membership",items:[["VIP Lounge",Crown],["Membership",Shield]]}
] as const;

function cx(...v:(string|false|undefined)[]) { return v.filter(Boolean).join(" "); }

export default function Home() {
  const [active,setActive] = useState("My Game Day");
  const [sport,setSport] = useState<Sport|"All">("All");
  const [games,setGames] = useState<Game[]>(demoGames);
  const [selected,setSelected] = useState<string[]>(["g1","g2"]);
  const [provider,setProvider] = useState("YouTube TV");
  const [streamUrl,setStreamUrl] = useState("");
  const [providerGame,setProviderGame] = useState("g1");
  const [bets,setBets] = useState<Bet[]>([]);
  const [showAdd,setShowAdd] = useState(false);
  const [showBet,setShowBet] = useState(false);
  const [showSettings,setShowSettings] = useState(false);
  const [layout,setLayout] = useState<"focus"|"grid"|"list">("focus");
  const [query,setQuery] = useState("");
  const [notice,setNotice] = useState("");
  const [mobileNav,setMobileNav] = useState(false);
  const [newGame,setNewGame] = useState({sport:"NFL" as Sport,away:"",home:"",time:"",network:""});
  const [newBet,setNewBet] = useState({sport:"NFL" as Sport,event:"",selection:"",odds:"",stake:""});
  const [mounted,setMounted] = useState(false);

  useEffect(()=> {
    setMounted(true);
    try {
      const raw=localStorage.getItem("tbl_personal_workspace");
      if(raw){const p=JSON.parse(raw); if(p.selected) setSelected(p.selected); if(p.provider) setProvider(p.provider); if(p.streamUrl) setStreamUrl(p.streamUrl); if(p.layout) setLayout(p.layout); if(p.bets) setBets(p.bets); if(p.games) setGames(p.games);}
    } catch {}
  },[]);
  useEffect(()=> {
    if(!mounted) return;
    localStorage.setItem("tbl_personal_workspace",JSON.stringify({selected,provider,streamUrl,layout,bets,games}));
  },[mounted,selected,provider,layout,bets,games]);

  const visibleGames=useMemo(()=>games.filter(g=>(sport==="All"||g.sport===sport) && `${g.away} ${g.home} ${g.sport}`.toLowerCase().includes(query.toLowerCase())),[games,sport,query]);
  const chosen=games.filter(g=>selected.includes(g.id));
  const notify=(s:string)=>{setNotice(s);window.setTimeout(()=>setNotice(""),2600);};
  const addGame=()=> {
    if(!newGame.away.trim()||!newGame.home.trim()) return;
    const g:Game={id:"custom-"+Date.now(),sport:newGame.sport,away:newGame.away.toUpperCase(),home:newGame.home.toUpperCase(),time:newGame.time||"Time not set",status:"MY GAME",network:newGame.network||"Choose provider",note:"Added to your personal board"};
    setGames(v=>[g,...v]); setSelected(v=>[g.id,...v]); setShowAdd(false); setNewGame({sport:"NFL",away:"",home:"",time:"",network:""}); notify("Game added to your personal board.");
  };
  const addBet=()=> {
    if(!newBet.event.trim()||!newBet.selection.trim()) return;
    setBets(v=>[{...newBet,id:"bet-"+Date.now(),status:"Open"},...v]);
    setShowBet(false);setNewBet({sport:"NFL",event:"",selection:"",odds:"",stake:""});notify("Selection saved to your tracker.");
  };
  const removeGame=(id:string)=>setSelected(v=>v.filter(x=>x!==id));
  const markBet=(id:string,status:Bet["status"])=>setBets(v=>v.map(b=>b.id===id?{...b,status}:b));
  const sectionTitle=active==="My Game Day"?"Your game day, your way":active;

  return <main className="app-shell">
    <aside className={cx("sidebar",mobileNav&&"sidebar-open")}>
      <div className="brand"><div className="brand-mark">TL</div><div><div className="brand-name">THE BETTING LAB</div><div className="brand-sub">SPORTS COMMAND CENTER</div></div><button className="icon-btn mobile-close" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-pill"><span className="live-dot"/><span>PERSONAL WORKSPACE</span><ChevronDown size={14}/></div>
      {nav.map(group=><div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(([label,Icon])=><button key={label} onClick={()=>{setActive(label);setMobileNav(false)}} className={cx("nav-item",active===label&&"active")}><Icon size={17}/><span>{label}</span>{label==="My Bet Tracker"&&bets.length>0&&<em>{bets.length}</em>}</button>)}</div>)}
      <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-crown"><Crown size={18}/></div><strong>Unlock the full experience</strong><p>Advanced research, deeper insights and a premium game-day workspace.</p><button onClick={()=>setActive("Membership")}>Explore Pro <ArrowUpRight size={14}/></button></div><button className="nav-item" onClick={()=>setShowSettings(true)}><Settings2 size={17}/>Workspace settings</button><div className="profile"><div className="avatar">A</div><div><strong>Member workspace</strong><small>Insider · Free</small></div><MoreDots/></div></div>
    </aside>

    <section className="main-area">
      <header className="topbar"><div className="top-left"><button className="icon-btn menu-btn" onClick={()=>setMobileNav(true)}><Menu/></button><span className="breadcrumb">THE BETTING LAB <span>/</span> {active.toUpperCase()}</span></div><div className="top-actions"><div className="searchbox"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search teams, games..." /></div><button className="icon-btn" onClick={()=>notify("You're all caught up.")}><Bell size={18}/></button><button className="avatar small-avatar" onClick={()=>setShowSettings(true)}>A</button></div></header>

      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> YOUR PERSONAL SPORTS UNIVERSE</div><h1>{sectionTitle}<span className="gold-period">.</span></h1><p className="subhead">Build the sports experience around what you want to follow.</p></div><div className="date-chip"><CalendarDays size={15}/> YOUR DASHBOARD</div></div>

        {active==="My Game Day"||active==="Watch Center"||active==="Live Scores" ? <>
          <div className="sport-bar"><div className="sport-scroll"><button className={cx("sport-chip",sport==="All"&&"selected")} onClick={()=>setSport("All")}>All sports</button>{sports.map(s=><button key={s} className={cx("sport-chip",sport===s&&"selected")} onClick={()=>setSport(s)}>{s}</button>)}</div><button className="outline-btn compact" onClick={()=>setShowSettings(true)}><SlidersHorizontal size={14}/> Customize</button></div>

          <div className="section-head"><div><h2>Your viewing board</h2><p>Choose the games you want in your personal lineup.</p></div><div className="head-actions"><div className="layout-switch"><button title="Focus layout" className={layout==="focus"?"on":""} onClick={()=>setLayout("focus")}><Eye size={15}/></button><button title="Grid layout" className={layout==="grid"?"on":""} onClick={()=>setLayout("grid")}><LayoutDashboard size={15}/></button><button title="List layout" className={layout==="list"?"on":""} onClick={()=>setLayout("list")}><SlidersHorizontal size={15}/></button></div><button className="gold-btn" onClick={()=>setShowAdd(true)}><Plus size={16}/> Add a game</button></div></div>

          <div className={cx("game-board",layout==="grid"&&"grid-mode",layout==="list"&&"list-mode")}>
            {chosen.length===0?<div className="empty-state"><Tv size={28}/><strong>Your board is ready for its first game.</strong><span>Add a matchup or choose one from the game directory.</span><button className="gold-btn" onClick={()=>setShowAdd(true)}><Plus size={15}/> Add your first game</button></div>:chosen.map((g,i)=><article className={cx("game-card",i===0&&layout==="focus"&&"featured")} key={g.id}>
              <div className="game-card-top"><span className="league-tag">{g.sport}</span><span className="status-tag">{g.status}</span><button className="subtle-icon" onClick={()=>removeGame(g.id)} title="Remove from board"><X size={15}/></button></div>
              <div className="matchup"><div className="team"><div className="team-badge">{g.away.slice(0,3)}</div><strong>{g.away}</strong></div><div className="versus"><span>VS</span><small>{g.time}</small></div><div className="team"><div className="team-badge">{g.home.slice(0,3)}</div><strong>{g.home}</strong></div></div>
              <div className="game-card-foot"><div><small>{g.note}</small><div className="provider-line"><Tv size={13}/> Provider: <b>{g.network}</b></div></div><button className="watch-btn" onClick={()=>{setProviderGame(g.id);setActive("Watch Center");setNotice("Choose your provider below to open the game.");}}><Tv size={14}/> Watch options <ExternalLink size={12}/></button></div>
            </article>)}
          </div>

          {active==="Watch Center"&&<div className="panel provider-panel"><div className="panel-title"><div><span className="eyebrow">YOUR SUBSCRIPTIONS</span><h2>Open with your provider</h2><p>The Betting Lab helps you organize the viewing experience. Your provider handles the actual stream.</p></div><div className="panel-icon"><Tv/></div></div><div className="provider-select"><label>Choose a game</label><select value={providerGame} onChange={e=>setProviderGame(e.target.value)}>{games.map(g=><option key={g.id} value={g.id}>{g.away} @ {g.home} · {g.sport}</option>)}</select><label>Your streaming provider</label><select value={provider} onChange={e=>setProvider(e.target.value)}>{providers.map(p=><option key={p}>{p}</option>)}</select><label className="stream-url-label">Paste your game or provider link</label><input className="stream-url-input" type="url" placeholder="https://..." value={streamUrl} onChange={e=>setStreamUrl(e.target.value)} /><button className="gold-btn" onClick={()=>{if(!streamUrl.trim()){notify("Paste your authorized provider link first.");return;}try{const u=new URL(streamUrl);if(!["https:","http:"].includes(u.protocol))throw new Error();window.open(u.toString(),"_blank","noopener,noreferrer");}catch{notify("Enter a valid http or https link.");}}}>Open my stream <ExternalLink size={15}/></button></div></div>}

          <div className="lower-grid"><div className="panel"><div className="panel-heading"><div><h2>Game directory</h2><p>Find a matchup and add it to your board.</p></div><Filter size={17}/></div><div className="directory-list">{visibleGames.filter(g=>!selected.includes(g.id)).map(g=><div className="directory-row" key={g.id}><div className="league-mini">{g.sport.slice(0,3).toUpperCase()}</div><div className="directory-match"><strong>{g.away} <span>@</span> {g.home}</strong><small>{g.sport} · {g.time}</small></div><span className="network-pill">{g.network}</span><button className="add-round" onClick={()=>setSelected(v=>[...v,g.id])}><Plus size={15}/></button></div>)}{visibleGames.every(g=>selected.includes(g.id))&&<div className="quiet-empty">No more games in this filter. Add a custom matchup.</div>}</div></div>
            <div className="panel bet-summary"><div className="panel-heading"><div><h2>My bet tracker</h2><p>Your selections, organized.</p></div><Wallet size={18}/></div><div className="bet-count"><strong>{bets.filter(b=>b.status==="Open").length.toString().padStart(2,"0")}</strong><span>OPEN SELECTIONS</span></div><div className="bet-summary-bottom"><span>Personal tracking · No wagers placed here</span><button onClick={()=>setActive("My Bet Tracker")}>Open tracker <ArrowUpRight size={13}/></button></div></div></div>
        </>:null}

        {active==="My Bet Tracker"&&<div className="panel full-panel"><div className="panel-heading"><div><h2>Your selections</h2><p>Manually track picks from any sportsbook. The Betting Lab does not accept wagers or deposits.</p></div><button className="gold-btn" onClick={()=>setShowBet(true)}><Plus size={15}/> Add selection</button></div>{bets.length===0?<div className="empty-state"><Wallet size={28}/><strong>Your tracker is empty.</strong><span>Add a selection to follow it on game day.</span><button className="gold-btn" onClick={()=>setShowBet(true)}>Add your first selection</button></div>:<div className="bet-list">{bets.map(b=><div className="bet-row" key={b.id}><div><span className="league-tag">{b.sport}</span><strong>{b.selection}</strong><small>{b.event} · {b.odds||"Odds not entered"} · Stake reference: {b.stake||"—"}</small></div><div className="bet-controls"><span className={cx("bet-status",b.status.toLowerCase())}>{b.status}</span><select value={b.status} onChange={e=>markBet(b.id,e.target.value as Bet["status"])}><option>Open</option><option>Won</option><option>Lost</option></select></div></div>)}</div>}</div>}

        {active==="Research Lab"||active==="Player Props"||active==="Performance"||active==="VIP Lounge"||active==="Membership"?<div className="feature-grid"><div className="feature-hero"><div className="eyebrow"><Zap size={13}/> THE NEXT LAYER</div><h2>{active==="Research Lab"?"Research that goes deeper.":active==="Player Props"?"Player performance, made clearer.":active==="Performance"?"Your tracking history, in one view.":active==="VIP Lounge"?"A better seat at the table.":"Choose your level of access."}</h2><p>This workspace is designed for your sports routine. Connect verified sports data and membership services to activate the full experience.</p><span className="coming-tag">INTEGRATION PHASE</span></div><div className="feature-tile"><BarChart3/><strong>Verified statistics</strong><p>Licensed game and player data, historical trends and matchup context.</p></div><div className="feature-tile"><TrendingUp/><strong>Performance insights</strong><p>Review your tracked selections and learn from your history.</p></div><div className="feature-tile"><Crown/><strong>Premium access</strong><p>Member research, curated insights and private community experiences.</p></div></div>:null}
        <footer className="footer"><span>THE BETTING LAB © 2026</span><span>Built around the way you watch sports.</span><span><CircleHelp size={13}/> Help & support</span></footer>
      </div>
    </section>

    {notice&&<div className="toast"><Check size={16}/>{notice}</div>}
    {showAdd&&<Modal title="Add a game to your board" close={()=>setShowAdd(false)}><div className="form-grid"><label>Sport<select value={newGame.sport} onChange={e=>setNewGame({...newGame,sport:e.target.value as Sport})}>{sports.map(s=><option key={s}>{s}</option>)}</select></label><label>Away team<input placeholder="e.g. KC" value={newGame.away} onChange={e=>setNewGame({...newGame,away:e.target.value})}/></label><label>Home team<input placeholder="e.g. BUF" value={newGame.home} onChange={e=>setNewGame({...newGame,home:e.target.value})}/></label><label>Game time<input placeholder="e.g. Sunday 3:25 PM" value={newGame.time} onChange={e=>setNewGame({...newGame,time:e.target.value})}/></label><label className="wide">Broadcast/provider note<input placeholder="e.g. CBS, ESPN, Peacock" value={newGame.network} onChange={e=>setNewGame({...newGame,network:e.target.value})}/></label></div><button className="gold-btn modal-submit" onClick={addGame}>Add to my board <Plus size={15}/></button></Modal>}
    {showBet&&<Modal title="Add a selection" close={()=>setShowBet(false)}><div className="form-grid"><label>Sport<select value={newBet.sport} onChange={e=>setNewBet({...newBet,sport:e.target.value as Sport})}>{sports.map(s=><option key={s}>{s}</option>)}</select></label><label>Game / event<input placeholder="Team vs. team" value={newBet.event} onChange={e=>setNewBet({...newBet,event:e.target.value})}/></label><label className="wide">Your selection<input placeholder="e.g. Player over 65.5 receiving yards" value={newBet.selection} onChange={e=>setNewBet({...newBet,selection:e.target.value})}/></label><label>Odds (optional)<input placeholder="-110" value={newBet.odds} onChange={e=>setNewBet({...newBet,odds:e.target.value})}/></label><label>Stake reference (optional)<input placeholder="$25" value={newBet.stake} onChange={e=>setNewBet({...newBet,stake:e.target.value})}/></label></div><button className="gold-btn modal-submit" onClick={addBet}>Save selection <Bookmark size={15}/></button></Modal>}
    {showSettings&&<Modal title="Personalize your workspace" close={()=>setShowSettings(false)}><p className="modal-copy">Your layout, game selections, provider preference and tracker are saved in this browser on this device.</p><label className="field-label">Default streaming provider<select value={provider} onChange={e=>setProvider(e.target.value)}>{providers.map(p=><option key={p}>{p}</option>)}</select></label><label className="field-label">Default board layout<select value={layout} onChange={e=>setLayout(e.target.value as "focus"|"grid"|"list")}><option value="focus">Focus · one featured game</option><option value="grid">Grid · multiple games</option><option value="list">List · compact lineup</option></select></label><button className="gold-btn modal-submit" onClick={()=>{setShowSettings(false);notify("Workspace preferences saved.")}}>Save preferences <Check size={15}/></button></Modal>}
  </main>;
}

function MoreDots(){return <span className="more-dots">•••</span>}
function Modal({title,close,children}:{title:string;close:()=>void;children:React.ReactNode}){return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div className="modal"><div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={close}><X size={18}/></button></div>{children}</div></div>}
