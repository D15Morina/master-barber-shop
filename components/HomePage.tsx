"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, CalendarDays, Check, ChevronRight, Clock3, Crown, Droplets,
  Instagram, MapPin, Menu, MessageCircle, Minus, Phone, Plus, Scissors,
  ShoppingBag, Smile, Sparkles, Star, Trash2, X
} from "lucide-react";
import { barbers, bookedSlots, products, services, type Product } from "@/lib/data";

const iconMap = { Scissors, Sparkles, Crown, Droplets, Smile, Star };
const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];

type CartItem = Product & { quantity: number };

type Booking = {
  id: string;
  serviceId: string;
  barberId: string;
  date: string;
  time: string;
  name: string;
  phone: string;
};

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedService, setSelectedService] = useState(services[0].id);
  const [selectedBarber, setSelectedBarber] = useState(barbers[0].id);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [bookingComplete, setBookingComplete] = useState(false);
  const [savedBookings, setSavedBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("master-barber-cart");
    const storedBookings = localStorage.getItem("master-barber-bookings");
    if (storedCart) setCart(JSON.parse(storedCart));
    if (storedBookings) setSavedBookings(JSON.parse(storedBookings));
  }, []);

  useEffect(() => {
    localStorage.setItem("master-barber-cart", JSON.stringify(cart));
  }, [cart]);

  const today = new Date();
  const minDate = today.toISOString().split("T")[0];
  const service = services.find((item) => item.id === selectedService)!;
  const barber = barbers.find((item) => item.id === selectedBarber)!;

  const unavailableTimes = useMemo(() => {
    const defaults = bookedSlots[selectedBarber] || [];
    const local = savedBookings
      .filter((item) => item.barberId === selectedBarber && item.date === selectedDate)
      .map((item) => item.time);
    return new Set([...defaults, ...local]);
  }, [savedBookings, selectedBarber, selectedDate]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function addToCart(product: Product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  }

  function updateQuantity(id: string, amount: number) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + amount) } : item)
      .filter((item) => item.quantity > 0));
  }

  function submitBooking(event: React.FormEvent) {
    event.preventDefault();
    if (!selectedDate || !selectedTime || !customerName.trim() || !customerPhone.trim()) return;
    const booking: Booking = {
      id: crypto.randomUUID(), serviceId: selectedService, barberId: selectedBarber,
      date: selectedDate, time: selectedTime, name: customerName.trim(), phone: customerPhone.trim()
    };
    const updated = [...savedBookings, booking];
    setSavedBookings(updated);
    localStorage.setItem("master-barber-bookings", JSON.stringify(updated));
    setBookingComplete(true);
  }

  function resetBooking() {
    setBookingOpen(false);
    setTimeout(() => {
      setBookingComplete(false); setSelectedTime(""); setCustomerName(""); setCustomerPhone("");
    }, 300);
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Master Barber Shop">
          <span className="brand-mark"><Scissors size={20} /></span>
          <span><b>MASTER</b><small>BARBER SHOP</small></span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {[["Shërbimet","services"],["Berberët","barbers"],["Produktet","products"],["Rreth nesh","about"],["Kontakti","contact"]].map(([label,id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <Link href="/admin">Admin</Link>
        </nav>
        <div className="header-actions">
          <button className="icon-button cart-button" onClick={() => setCartOpen(true)} aria-label="Hap shportën"><ShoppingBag size={20}/>{cartCount > 0 && <span>{cartCount}</span>}</button>
          <button className="primary-button compact" onClick={() => setBookingOpen(true)}><CalendarDays size={17}/> Rezervo</button>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-overlay" />
        <div className="hero-content container">
          <span className="eyebrow light"><Sparkles size={15}/> Detajet bëjnë diferencën</span>
          <h1>Stili yt.<br/><em>Koha jote.</em><br/>Berberi yt.</h1>
          <p>Prerje precize, atmosferë premium dhe rezervim online pa pritje. Zgjidh shërbimin, berberin dhe orarin që të përshtatet.</p>
          <div className="hero-actions">
            <button className="primary-button large" onClick={() => setBookingOpen(true)}>Rezervo termin <ArrowRight size={19}/></button>
            <a className="secondary-button light-button" href="#services">Shiko shërbimet</a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack"><span>AK</span><span>LM</span><span>DH</span></div>
            <div><div className="stars">★★★★★</div><small>4.9 nga klientët tanë</small></div>
          </div>
        </div>
        <div className="hero-card">
          <span className="status-dot"/> Hapur sot
          <strong>09:00 — 18:00</strong>
          <small>Gjilan, Kosovë</small>
        </div>
      </section>

      <section className="trust-strip">
        <div><strong>10+</strong><span>Vite eksperiencë</span></div>
        <div><strong>4.9</strong><span>Vlerësim mesatar</span></div>
        <div><strong>3</strong><span>Berberë profesionistë</span></div>
        <div><strong>2K+</strong><span>Klientë të kënaqur</span></div>
      </section>

      <section className="section container" id="services">
        <div className="section-heading"><div><span className="eyebrow">Shërbimet tona</span><h2>Gjithçka që të duhet.<br/><em>Në një vend.</em></h2></div><p>Nga prerja klasike te stili modern — çdo shërbim realizohet me kujdes, precizitet dhe produkte profesionale.</p></div>
        <div className="service-grid">
          {services.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return <article className="service-card" key={item.id}>
              <div className="service-icon"><Icon size={25}/></div><div className="service-meta"><span>{item.duration} min</span><strong>€{item.price}</strong></div>
              <h3>{item.name}</h3><p>{item.description}</p>
              <button className="text-button" onClick={() => { setSelectedService(item.id); setBookingOpen(true); }}>Rezervo këtë shërbim <ChevronRight size={17}/></button>
            </article>;
          })}
        </div>
      </section>

      <section className="dark-section" id="barbers">
        <div className="section container">
          <div className="section-heading dark-heading"><div><span className="eyebrow light">Ekipi ynë</span><h2>Duart pas<br/><em>stilit tënd.</em></h2></div><p>Profesionistë me përvojë, secili me stilin dhe specialitetin e vet. Zgjidh berberin që të përshtatet.</p></div>
          <div className="barber-grid">
            {barbers.map((item) => <article className="barber-card" key={item.id}>
              <div className="barber-image"><img src={item.image} alt={item.name}/><span><Star size={14} fill="currentColor"/> {item.rating}</span></div>
              <div className="barber-info"><small>{item.role}</small><h3>{item.name}</h3><p>{item.experience}</p><div className="chips">{item.specialties.map(tag => <span key={tag}>{tag}</span>)}</div><button className="secondary-button full" onClick={() => { setSelectedBarber(item.id); setBookingOpen(true); }}>Rezervo me {item.name.split(" ")[0]}</button></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section container about-grid" id="about">
        <div className="about-images"><img className="about-main" src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=85" alt="Brendësia e barber shop"/><div className="experience-badge"><strong>10+</strong><span>vite duke<br/>krijuar stil</span></div></div>
        <div className="about-copy"><span className="eyebrow">Master Barber Shop</span><h2>Më shumë se<br/>një <em>prerje.</em></h2><p>Ne besojmë se një vizitë te berberi duhet të jetë një eksperiencë. Një moment për veten, në një ambient të pastër, modern dhe miqësor.</p><p>Çdo detaj — nga konsultimi deri te përfundimi — realizohet me standarde të larta dhe kujdes të vërtetë.</p><div className="feature-list"><span><Check/> Higjienë profesionale</span><span><Check/> Produkte premium</span><span><Check/> Rezervim pa pritje</span><span><Check/> Çmime të arsyeshme</span></div><button className="primary-button" onClick={() => setBookingOpen(true)}>Rezervo eksperiencën</button></div>
      </section>

      <section className="soft-section" id="products">
        <div className="section container">
          <div className="section-heading"><div><span className="eyebrow">Shop profesional</span><h2>Mbaje stilin<br/><em>edhe në shtëpi.</em></h2></div><p>Produkte të zgjedhura nga berberët tanë për stilim, kujdes dhe rezultate profesionale çdo ditë.</p></div>
          <div className="product-grid">{products.map(product => <article className="product-card" key={product.id}><div className="product-image">{product.badge && <span className="product-badge">{product.badge}</span>}<img src={product.image} alt={product.name}/><button onClick={() => addToCart(product)} aria-label={`Shto ${product.name}`}><Plus/></button></div><small>{product.category}</small><h3>{product.name}</h3><div><strong>€{product.price.toFixed(2)}</strong><span>{product.stock} në stok</span></div></article>)}</div>
        </div>
      </section>

      <section className="testimonial-section"><div className="container testimonial"><div className="quote-mark">“</div><blockquote>Atmosferë shumë e mirë, staf profesional dhe rezervimi online më kurseu kohë. Prerja doli pikërisht siç e kërkova.</blockquote><div className="reviewer"><span>EA</span><div><strong>Erion A.</strong><small>Klient i verifikuar · ★★★★★</small></div></div></div></section>

      <section className="section container"><div className="section-heading"><div><span className="eyebrow">Nga blogu</span><h2>Këshilla për<br/><em>stilin tënd.</em></h2></div><p>Udhëzime praktike nga profesionistët tanë për flokë, mjekër dhe mirëmbajtje të përditshme.</p></div><div className="blog-grid">{[
        ["Si të zgjedhësh prerjen sipas formës së fytyrës","5 min lexim","https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=85"],
        ["3 hapa për një mjekër të rregulluar çdo ditë","4 min lexim","https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?auto=format&fit=crop&w=900&q=85"],
        ["Wax apo gel? Zgjidh produktin e duhur","3 min lexim","https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&w=900&q=85"]
      ].map(([title,time,image]) => <article className="blog-card" key={title}><img src={image} alt=""/><small>{time}</small><h3>{title}</h3><button className="text-button">Lexo artikullin <ArrowRight size={17}/></button></article>)}</div></section>

      <section className="contact-section" id="contact"><div className="container contact-grid"><div><span className="eyebrow light">Na vizito</span><h2>Gati për një<br/><em>pamje të re?</em></h2><p>Rezervo online ose na kontakto direkt. Të presim në zemër të Gjilanit.</p><button className="primary-button large" onClick={() => setBookingOpen(true)}>Rezervo tani <CalendarDays size={19}/></button></div><div className="contact-cards"><a href="tel:+38344123456"><Phone/><span><small>Telefoni</small><strong>+383 44 123 456</strong></span></a><div><MapPin/><span><small>Lokacioni</small><strong>Qendra, Gjilan, Kosovë</strong></span></div><div><Clock3/><span><small>Orari</small><strong>Hën — Sht · 09:00 — 18:00</strong></span></div><a href="#"><MessageCircle/><span><small>WhatsApp / Viber</small><strong>Na shkruaj direkt</strong></span></a></div></div></section>

      <footer><div className="container footer-grid"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Scissors size={20}/></span><span><b>MASTER</b><small>BARBER SHOP</small></span></a><p>Stil profesional. Rezervim i thjeshtë. Eksperiencë që mbahet mend.</p><div className="socials"><a href="#" aria-label="Instagram"><Instagram/></a><a href="#" aria-label="WhatsApp"><MessageCircle/></a></div></div><div className="container footer-bottom"><span>© 2026 Master Barber Shop. Demo website.</span><span>Gjilan, Kosovë</span></div></footer>

      {bookingOpen && <div className="modal-backdrop" onMouseDown={resetBooking}><div className="modal booking-modal" onMouseDown={e => e.stopPropagation()}><button className="modal-close" onClick={resetBooking}><X/></button>{bookingComplete ? <div className="success-state"><div><Check size={38}/></div><span className="eyebrow">Rezervimi u konfirmua</span><h2>Shihemi së shpejti, {customerName.split(" ")[0]}!</h2><p>Termini me <strong>{barber.name}</strong> për <strong>{service.name}</strong> është rezervuar më {selectedDate} në ora {selectedTime}.</p><button className="primary-button full" onClick={resetBooking}>Përfundo</button></div> : <form onSubmit={submitBooking}><span className="eyebrow">Rezervim online</span><h2>Zgjidh termin tënd</h2><p className="modal-intro">Vetëm disa hapa dhe termini yt është gati.</p><label>1. Zgjidh shërbimin</label><div className="selection-grid service-selection">{services.map(item => <button type="button" className={selectedService === item.id ? "selection active" : "selection"} key={item.id} onClick={() => setSelectedService(item.id)}><span>{item.name}</span><small>€{item.price} · {item.duration} min</small></button>)}</div><label>2. Zgjidh berberin</label><div className="selection-grid barber-selection">{barbers.map(item => <button type="button" className={selectedBarber === item.id ? "selection active" : "selection"} key={item.id} onClick={() => { setSelectedBarber(item.id); setSelectedTime(""); }}><img src={item.image} alt=""/><span>{item.name}</span></button>)}</div><label htmlFor="booking-date">3. Zgjidh datën</label><input id="booking-date" type="date" min={minDate} value={selectedDate} onChange={e => { setSelectedDate(e.target.value); setSelectedTime(""); }} required/><label>4. Zgjidh orën</label><div className="time-grid">{times.map(time => { const unavailable = unavailableTimes.has(time); return <button type="button" disabled={!selectedDate || unavailable} className={selectedTime === time ? "time active" : "time"} onClick={() => setSelectedTime(time)} key={time}>{time}{unavailable && <small>Zënë</small>}</button>; })}</div><div className="customer-grid"><div><label htmlFor="name">Emri dhe mbiemri</label><input id="name" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="p.sh. Erion Krasniqi" required/></div><div><label htmlFor="phone">Numri i telefonit</label><input id="phone" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} placeholder="p.sh. 044 123 456" required/></div></div><div className="booking-summary"><span><Scissors/> {service.name}</span><span><Clock3/> {service.duration} min</span><strong>€{service.price}</strong></div><button className="primary-button full large" disabled={!selectedDate || !selectedTime}>Konfirmo rezervimin</button></form>}</div></div>}

      {cartOpen && <div className="drawer-backdrop" onMouseDown={() => setCartOpen(false)}><aside className="cart-drawer" onMouseDown={e => e.stopPropagation()}><div className="drawer-header"><div><span className="eyebrow">Porosia jote</span><h2>Shporta ({cartCount})</h2></div><button className="icon-button" onClick={() => setCartOpen(false)}><X/></button></div>{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={48}/><h3>Shporta është bosh</h3><p>Shto produktet që dëshiron dhe merre porosinë në dyqan.</p><button className="primary-button" onClick={() => setCartOpen(false)}>Shiko produktet</button></div> : <><div className="cart-items">{cart.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt=""/><div><h3>{item.name}</h3><span>€{item.price.toFixed(2)}</span><div className="quantity"><button onClick={() => updateQuantity(item.id,-1)}><Minus size={14}/></button><b>{item.quantity}</b><button onClick={() => updateQuantity(item.id,1)}><Plus size={14}/></button></div></div><button className="trash" onClick={() => setCart(cart.filter(p => p.id !== item.id))}><Trash2 size={18}/></button></div>)}</div><div className="cart-footer"><div><span>Totali</span><strong>€{cartTotal.toFixed(2)}</strong></div><p>Pagesa dhe marrja bëhen në dyqan.</p><button className="primary-button full large" onClick={() => alert("Porosia demo u regjistrua! Në versionin real do të ruhet në databazë.")}>Porosit për Pickup</button></div></>}</aside></div>}
    </main>
  );
}
