"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Clock3, Search, Wrench } from "lucide-react";

// Hardcoded fictional records for the demo portal; not linked to dashboard localStorage tickets.
const demo = [
 {id:"FX-2026-0842",customer:"Aarav Sharma",device:"MacBook Pro 14”",issue:"Battery not holding charge",status:"In progress",date:"11 Dec 2026",amount:"₹8,499",step:3},
 {id:"FX-2026-0839",customer:"Ananya Iyer",device:"Samsung S23",issue:"Charging port issue",status:"Ready for pickup",date:"10 Dec 2026",amount:"₹2,499",step:4},
 {id:"FX-2026-0837",customer:"Ishita Das",device:"iPad Air 5",issue:"Liquid damage assessment",status:"Completed",date:"10 Dec 2026",amount:"₹5,600",step:5},
];
const steps=["Request received","Diagnosis","Estimate approval","Repair in progress","Ready for pickup","Completed"];
export default function TrackPage(){
 const [id,setId]=useState(""),[result,setResult]=useState<(typeof demo)[number]|null>(null),[searched,setSearched]=useState(false);
 function search(e:React.FormEvent){e.preventDefault();setResult(demo.find(x=>x.id.toLowerCase()===id.trim().toLowerCase())||null);setSearched(true)}
 return <main className="track-page"><header className="track-nav"><Link href="/" className="track-brand"><span><Wrench size={17}/></span>fixtrack<span className="brand-dot">.</span></Link><span>Customer portal</span></header><section className="track-content"><div className="track-eyebrow">SERVICE STATUS · CUSTOMER ACCESS</div><h1>Your repair.<br/><em>In the know.</em></h1><p className="track-intro">Enter the service ticket ID shared by your repair centre to check the latest status of your device.</p><form className="track-form" onSubmit={search}><label htmlFor="ticket-id">SERVICE TICKET ID</label><div><Search size={17}/><input id="ticket-id" value={id} onChange={e=>setId(e.target.value)} placeholder="e.g. FX-2026-0842" required/><button type="submit">Track repair</button></div></form><p className="track-hint">Demo IDs: FX-2026-0842 · FX-2026-0839 · FX-2026-0837</p>
 {searched&&(!result?<div className="track-error">We couldn’t find that ticket. Check the ID and try again.</div>:<section className="track-result"><div className="result-top"><div><span className="track-eyebrow">TICKET {result.id}</span><h2>{result.device}</h2><p>{result.issue}</p></div><span className="track-state">{result.status}</span></div><div className="result-meta"><div><small>Customer</small><b>{result.customer}</b></div><div><small>Received</small><b>{result.date}</b></div><div><small>Current estimate</small><b>{result.amount}</b></div></div><div className="track-progress-title"><b>Repair progress</b><span>{result.step} of 6 stages</span></div><div className="track-steps">{steps.map((s,i)=><div className={"track-step "+(i<result.step?"done":"")} key={s}><div className="step-marker">{i<result.step?<CheckCircle2 size={17}/>:<Circle size={17}/>}</div><span>{s}</span>{i===result.step-1&&<small>Current stage</small>}</div>)}</div><div className="track-note"><Clock3 size={16}/> Status reflects the latest update from the service desk.</div></section>)}
 <div className="track-help">Need help? Contact your repair centre directly and share your ticket ID.</div></section><footer className="track-footer">Powered by <b>fixtrack.</b> · Service, made clear.</footer></main>
}
