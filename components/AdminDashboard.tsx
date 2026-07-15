"use client";
import { useEffect, useState } from "react";
import { AdminShell } from "./AdminShell";
import { CalendarDays, CheckCircle2, Clock3, Package } from "lucide-react";

const appointments = [
  { time:"09:00", client:"Erion A.", service:"Prerje + mjekër", barber:"Ardit K.", status:"Në pritje" },
  { time:"10:00", client:"Luan B.", service:"Prerje flokësh", barber:"Leon M.", status:"Në proces" },
  { time:"10:30", client:"Drin H.", service:"Stilim premium", barber:"Dren H.", status:"Në pritje" },
  { time:"11:30", client:"Arian K.", service:"Rregullim mjekre", barber:"Ardit K.", status:"Konfirmuar" }
];

export function AdminDashboard() {
  const [bookings, setBookings] = useState(0);
  useEffect(() => { const data = JSON.parse(localStorage.getItem("master-barber-bookings") || "[]"); setBookings(data.length); }, []);
  return <AdminShell title="Mirë se erdhe, Admin">
      <section className="metric-grid"><article><span className="metric-icon"><CalendarDays/></span><div><small>Terminet sot</small><strong>{12 + bookings}</strong><em>+3 nga dje</em></div></article><article><span className="metric-icon"><Clock3/></span><div><small>Në pritje</small><strong>7</strong><em>Termini i ardhshëm 09:00</em></div></article><article><span className="metric-icon"><CheckCircle2/></span><div><small>Të përfunduara</small><strong>5</strong><em>€34 të ardhura</em></div></article><article><span className="metric-icon"><Package/></span><div><small>Stok i ulët</small><strong>2</strong><em>Kërkon vëmendje</em></div></article></section>
      <section className="dashboard-content-grid"><article className="dashboard-panel appointments-panel"><div className="panel-title"><div><h2>Terminet e sotme</h2><p>Orari i ekipit për sot</p></div><a href="/admin/terminet">Shiko të gjitha</a></div><div className="appointment-list">{appointments.map((a,i)=><div className="appointment-row" key={a.time+a.client}><strong>{a.time}</strong><span className="mini-avatar">{a.client.slice(0,2)}</span><div><b>{a.client}</b><small>{a.service}</small></div><div><b>{a.barber}</b><small>Berberi</small></div><span className={`status status-${i}`}>{a.status}</span><button aria-label="Më shumë">•••</button></div>)}</div></article><article className="dashboard-panel"><div className="panel-title"><div><h2>Performanca</h2><p>Kjo javë</p></div></div><div className="bar-chart">{[46,65,55,82,72,93,40].map((h,i)=><div key={i}><span style={{height:`${h}%`}}></span><small>{["H","M","M","E","P","Sh","D"][i]}</small></div>)}</div><div className="performance-total"><span>Termine këtë javë</span><strong>68</strong></div></article></section>
      <section className="dashboard-panel"><div className="panel-title"><div><h2>Statusi i berberëve</h2><p>Disponueshmëria në kohë reale</p></div><a href="/admin/berberet">Menaxho ekipin</a></div><div className="team-status"><div><span className="mini-avatar">AK</span><p><b>Ardit K.</b><small>Master Barber</small></p><em className="busy">Me klient · deri 09:45</em></div><div><span className="mini-avatar">LM</span><p><b>Leon M.</b><small>Senior Barber</small></p><em className="available">I lirë</em></div><div><span className="mini-avatar">DH</span><p><b>Dren H.</b><small>Style Specialist</small></p><em className="available">I lirë</em></div></div></section>
    </AdminShell>;
}
