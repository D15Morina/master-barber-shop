"use client";

import { useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal } from "lucide-react";
import { AdminShell } from "./AdminShell";

type Row = { primary: string; secondary: string; detail: string; meta: string; status: string };

const content: Record<string, { title: string; description: string; action: string; columns: string[]; rows: Row[] }> = {
  terminet: { title: "Terminet", description: "Menaxho orarin, klientët dhe statusin e çdo termini.", action: "Shto termin", columns: ["Klienti", "Shërbimi", "Berberi / Koha", "Statusi"], rows: [
    { primary:"Erion Ahmeti", secondary:"044 123 456", detail:"Prerje + mjekër", meta:"Ardit K. · 09:00", status:"Në pritje" },
    { primary:"Luan Berisha", secondary:"045 222 310", detail:"Prerje flokësh", meta:"Leon M. · 10:00", status:"Në proces" },
    { primary:"Drin Hyseni", secondary:"049 508 410", detail:"Stilim premium", meta:"Dren H. · 10:30", status:"Konfirmuar" },
    { primary:"Arian Krasniqi", secondary:"044 913 201", detail:"Rregullim mjekre", meta:"Ardit K. · 11:30", status:"Përfunduar" },
  ]},
  produktet: { title: "Produktet", description: "Kontrollo çmimet, kategoritë dhe gjendjen e stokut.", action: "Shto produkt", columns: ["Produkti", "Kategoria", "Çmimi / Stoku", "Statusi"], rows: [
    { primary:"Matte Styling Clay", secondary:"SKU MB-001", detail:"Stilim flokësh", meta:"€8.00 · 14 copë", status:"Në stok" },
    { primary:"Beard Oil Classic", secondary:"SKU MB-002", detail:"Kujdes mjekre", meta:"€7.00 · 9 copë", status:"Në stok" },
    { primary:"Clipper Pro X", secondary:"SKU MB-003", detail:"Makineri", meta:"€49.00 · 3 copë", status:"Stok i ulët" },
    { primary:"Alkool Dezinfektues", secondary:"SKU MB-004", detail:"Higjienë", meta:"€4.00 · 2 copë", status:"Stok i ulët" },
  ]},
  berberet: { title: "Berberët", description: "Menaxho ekipin, rolet dhe oraret individuale.", action: "Shto berber", columns: ["Berberi", "Roli", "Orari", "Statusi"], rows: [
    { primary:"Ardit Krasniqi", secondary:"ardit@masterbarber.com", detail:"Master Barber", meta:"Hën–Sht · 09:00–18:00", status:"Aktiv" },
    { primary:"Leon Morina", secondary:"leon@masterbarber.com", detail:"Senior Barber", meta:"Hën–Sht · 09:00–18:00", status:"Aktiv" },
    { primary:"Dren Hoxha", secondary:"dren@masterbarber.com", detail:"Style Specialist", meta:"Mar–Sht · 10:00–18:00", status:"Aktiv" },
  ]},
  sherbimet: { title: "Shërbimet", description: "Përcakto çmimet, kohëzgjatjen dhe disponueshmërinë.", action: "Shto shërbim", columns: ["Shërbimi", "Përshkrimi", "Çmimi / Kohëzgjatja", "Statusi"], rows: [
    { primary:"Prerje flokësh", secondary:"Shërbimi kryesor", detail:"Prerje moderne sipas stilit", meta:"€4.00 · 30 min", status:"Aktiv" },
    { primary:"Rregullim mjekre", secondary:"Mjekër", detail:"Formësim dhe përfundim preciz", meta:"€1.00 · 15 min", status:"Aktiv" },
    { primary:"Prerje + mjekër", secondary:"Paketë", detail:"Kombinimi më i kërkuar", meta:"€5.00 · 45 min", status:"Aktiv" },
    { primary:"Ngjyrosje flokësh", secondary:"Ngjyrosje", detail:"Ngjyrosje dhe stilim profesional", meta:"€8.00 · 60 min", status:"Aktiv" },
  ]},
  vleresimet: { title: "Vlerësimet", description: "Aprovo dhe menaxho përshtypjet e klientëve.", action: "Shto vlerësim", columns: ["Klienti", "Vlerësimi", "Komenti", "Statusi"], rows: [
    { primary:"Besnik M.", secondary:"★★★★★", detail:"Shërbim shumë profesional dhe i shpejtë.", meta:"12 Korrik 2026", status:"Publikuar" },
    { primary:"Altin R.", secondary:"★★★★★", detail:"Rezervimi online ishte shumë i lehtë.", meta:"10 Korrik 2026", status:"Publikuar" },
    { primary:"Aron H.", secondary:"★★★★☆", detail:"Ambient i pastër dhe staf miqësor.", meta:"8 Korrik 2026", status:"Në shqyrtim" },
  ]},
  porosite: { title: "Porositë", description: "Menaxho porositë për marrje në lokal dhe gjendjen e tyre.", action: "Shto porosi", columns: ["Klienti", "Produkti", "Totali / Marrja", "Statusi"], rows: [
    { primary:"Yll Gashi", secondary:"044 300 101", detail:"Matte Styling Clay × 2", meta:"€16.00 · Sot 16:00", status:"E re" },
    { primary:"Ermal K.", secondary:"049 720 331", detail:"Beard Oil Classic × 1", meta:"€7.00 · Sot 17:30", status:"Gati" },
  ]},
};

export function AdminSectionPage({ section }: { section: keyof typeof content }) {
  const page = content[section];
  const [query, setQuery] = useState("");
  const rows = useMemo(() => page.rows.filter(row => Object.values(row).join(" ").toLowerCase().includes(query.toLowerCase())), [page.rows, query]);
  return <AdminShell title={page.title}>
    <section className="admin-page-intro"><div><p>{page.description}</p></div><button className="primary-button" onClick={() => alert(`${page.action} — funksioni lidhet me databazën në versionin e klientit.`)}><Plus/> {page.action}</button></section>
    <section className="dashboard-panel admin-management-panel">
      <div className="admin-toolbar"><label><Search/><input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Kërko te ${page.title.toLowerCase()}...`} /></label><button className="secondary-button"><SlidersHorizontal/> Filtro</button></div>
      <div className="admin-table-head">{page.columns.map(column => <span key={column}>{column}</span>)}<span>Veprime</span></div>
      <div className="admin-table-body">{rows.map((row, index) => <article className="admin-table-row" key={row.primary}>
        <div><span className="mini-avatar">{row.primary.split(" ").map(x=>x[0]).join("").slice(0,2)}</span><p><b>{row.primary}</b><small>{row.secondary}</small></p></div>
        <div><b>{row.detail}</b></div><div><b>{row.meta}</b></div><div><span className={`management-status status-kind-${index % 4}`}>{row.status}</span></div>
        <div className="row-actions"><button onClick={() => alert(`Duke redaktuar: ${row.primary}`)}>Edito</button><button onClick={() => alert(`Veprime për: ${row.primary}`)}>•••</button></div>
      </article>)}</div>
      {!rows.length && <div className="empty-search">Nuk u gjet asnjë rezultat.</div>}
    </section>
  </AdminShell>;
}
