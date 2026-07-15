"use client";
import Link from "next/link";
import { CalendarDays, Check, Clock3, Scissors, User, Phone } from "lucide-react";

export function BarberDashboard(){
 const queue=[
  {time:"09:00",name:"Erion A.",phone:"044 123 456",service:"Prerje + mjekër",duration:"45 min",state:"Tani"},
  {time:"10:00",name:"Arian K.",phone:"045 222 111",service:"Prerje flokësh",duration:"30 min",state:"Në pritje"},
  {time:"11:30",name:"Lirim D.",phone:"049 444 333",service:"Stilim premium",duration:"40 min",state:"Në pritje"},
  {time:"14:00",name:"Besnik H.",phone:"044 999 222",service:"Rregullim mjekre",duration:"15 min",state:"Në pritje"}
 ];
 return <main className="barber-dashboard"><header><div className="dashboard-brand"><span><Scissors/></span><div><b>MASTER</b><small>BARBER PANEL</small></div></div><Link href="/">Kthehu në website</Link></header><section className="barber-welcome"><div><span className="eyebrow">Orari im</span><h1>Përshëndetje, Ardit.</h1><p>Ke 4 termine të planifikuara për sot.</p></div><div className="barber-date"><CalendarDays/><span><small>E mërkurë</small><strong>15 Korrik</strong></span></div></section><section className="barber-stats"><article><Clock3/><span><small>Termini i ardhshëm</small><strong>09:00</strong></span></article><article><User/><span><small>Klientë sot</small><strong>4</strong></span></article><article><Check/><span><small>Të përfunduar</small><strong>0</strong></span></article></section><section className="queue-section"><div className="panel-title"><div><h2>Radha e sotme</h2><p>Menaxho terminet dhe statusin e klientëve</p></div></div><div className="queue-list">{queue.map((item,i)=><article className={i===0?"queue-card current":"queue-card"} key={item.time}><div className="queue-time"><strong>{item.time}</strong><small>{item.duration}</small></div><span className="mini-avatar">{item.name.slice(0,2)}</span><div className="queue-person"><h3>{item.name}</h3><p><Phone size={14}/> {item.phone}</p></div><div className="queue-service"><small>Shërbimi</small><strong>{item.service}</strong></div><span className={i===0?"queue-state now":"queue-state"}>{item.state}</span><button className="primary-button compact"><Check size={16}/> Përfundo</button></article>)}</div></section></main>
}
