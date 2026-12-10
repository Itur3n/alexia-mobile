"use client";

import { useState } from "react";
import {
  Activity, Bell, BookOpen, CalendarDays, CheckSquare, ChevronRight, ExternalLink,
  CircleHelp, FileText, GraduationCap, Home, Images, Link2, Menu,
  MessageSquare, MoreHorizontal, Search, Settings, X, LayoutGrid,
  Clock3, Users, ClipboardList, UserRound, PanelLeftClose
} from "lucide-react";

type Section = "Inicio" | "Mis áreas" | "Seguimiento diario" | "Boletines de notas" | "Calificaciones" | "Agenda" | "Galerías" | "Enlaces" | "Comunicación" | "Tareas y actividades" | "Datos académicos";

const sections: { name: Section; icon: typeof Home; group: string }[] = [
  { name: "Inicio", icon: Home, group: "Principal" },
  { name: "Mis áreas", icon: GraduationCap, group: "Académico" },
  { name: "Seguimiento diario", icon: Activity, group: "Académico" },
  { name: "Boletines de notas", icon: FileText, group: "Académico" },
  { name: "Calificaciones", icon: CheckSquare, group: "Académico" },
  { name: "Agenda", icon: CalendarDays, group: "Organización" },
  { name: "Comunicación", icon: MessageSquare, group: "Organización" },
  { name: "Tareas y actividades", icon: ClipboardList, group: "Organización" },
  { name: "Galerías", icon: Images, group: "Recursos" },
  { name: "Enlaces", icon: Link2, group: "Recursos" },
  { name: "Datos académicos", icon: BookOpen, group: "Cuenta" },
];

const subjects = [
  "Lengua Castellana y Literatura",
  "Geografía e Historia",
  "Física y Química",
  "Valenciano: Lengua y Literatura",
  "Francés",
  "English Literature",
  "Matemáticas",
  "Biología y Geología",
];

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <div className="empty-icon"><FileText size={23} /></div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="demo-note">Los datos reales aparecerán cuando exista un método de conexión compatible y autorizado.</span>
    </div>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState<Section>("Inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const choose = (section: Section) => {
    setActive(section);
    setMenuOpen(false);
  };

  const filteredSubjects = subjects.filter((subject) => subject.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><GraduationCap size={23} /></div>
          <div><strong>alexia</strong><span>mobile</span></div>
          <button className="icon-button sidebar-close" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)}><X size={19} /></button>
        </div>
        <div className="profile-mini">
          <div className="avatar"><UserRound size={20} /></div>
          <div><strong>Espacio académico</strong><span>Tu cuenta Alexia</span></div>
        </div>
        <nav className="side-nav" aria-label="Navegación principal">
          {["Principal", "Académico", "Organización", "Recursos", "Cuenta"].map((group) => (
            <div className="nav-group" key={group}>
              <p className="nav-label">{group}</p>
              {sections.filter((item) => item.group === group).map(({ name, icon: Icon }) => (
                <button key={name} onClick={() => choose(name)} className={`nav-item ${active === name ? "active" : ""}`}>
                  <Icon size={18} strokeWidth={1.9} /><span>{name}</span>
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-footer"><Settings size={16} /> Interfaz en desarrollo <span className="status-dot" /></div>
      </aside>

      {menuOpen && <button className="scrim" aria-label="Cerrar menú" onClick={() => setMenuOpen(false)} />}

      <section className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Abrir menú" onClick={() => setMenuOpen(true)}><Menu size={22} /></button>
          <div className="breadcrumb"><span>Alexia</span><ChevronRight size={14} /><strong>{active}</strong></div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Ayuda"><CircleHelp size={19} /></button>
            <button className="icon-button notification-button" aria-label="Notificaciones"><Bell size={19} /><i /></button>
            <div className="top-avatar"><UserRound size={18} /></div>
          </div>
        </header>

        <div className="page-content">
          {active === "Inicio" ? (
            <>
              <div className="welcome-row">
                <div><p className="eyebrow">TU ESPACIO ESCOLAR</p><h1>Visión general</h1><p className="muted">Accede rápidamente a las secciones de tu Alexia.</p></div>
                <div className="welcome-icon"><GraduationCap size={30} /></div>
              </div>
              <div className="notice"><div className="notice-icon"><Activity size={18} /></div><div><strong>Conexión con Alexia pendiente</strong><p>Esta web está protegida con una contraseña propia. La sesión de Alexia se abre siempre en su página oficial; todavía no se importan notas ni datos personales automáticamente.</p><a className="alexia-link" href="https://web2.alexiaedu.com/ACWeb/LogOn.aspx?key=32bs6D%2fTuik%3d" target="_blank" rel="noopener noreferrer">Abrir Alexia oficial <ExternalLink size={13}/></a></div></div>
              <div className="section-heading"><div><h2>Accesos rápidos</h2><p>Tus herramientas académicas</p></div><span className="count-pill">11 secciones</span></div>
              <div className="quick-grid">
                {sections.filter((item) => item.name !== "Inicio").map(({ name, icon: Icon }, index) => (
                  <button className="quick-card" key={name} onClick={() => choose(name)}>
                    <div className={`quick-icon tone-${index % 5}`}><Icon size={21} /></div>
                    <span>{name}</span><ChevronRight className="quick-arrow" size={17} />
                  </button>
                ))}
              </div>
              <div className="section-heading subject-heading"><div><h2>Mis áreas</h2><p>Asignaturas de tu espacio académico</p></div><button className="text-button" onClick={() => choose("Mis áreas")}>Ver todas <ChevronRight size={15}/></button></div>
              <div className="subject-list">
                {subjects.slice(0, 4).map((subject, index) => <button key={subject} className="subject-row" onClick={() => choose("Mis áreas")}><div className="subject-avatar">{index + 1}</div><span>{subject}</span><ChevronRight size={17}/></button>)}
              </div>
            </>
          ) : (
            <>
              <div className="welcome-row">
                <div><p className="eyebrow">ALEXIA · ESPACIO ACADÉMICO</p><h1>{active}</h1><p className="muted">Acceso adaptado a la pantalla de tu dispositivo.</p></div>
                <div className="welcome-icon"><GraduationCap size={30} /></div>
              </div>
              {active === "Mis áreas" ? (
                <>
                  <div className="search-box"><Search size={18}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar asignaturas..." aria-label="Buscar asignaturas"/></div>
                  <div className="subject-list large-list">{filteredSubjects.map((subject, index) => <button key={subject} className="subject-row" onClick={() => setActive("Seguimiento diario")}><div className="subject-avatar">{index + 1}</div><span>{subject}</span><ChevronRight size={17}/></button>)}</div>
                  <p className="helper-text">Contenido de demostración. No representa tus asignaturas ni tus calificaciones reales.</p>
                </>
              ) : active === "Agenda" ? (
                <div className="calendar-card"><div className="calendar-head"><div><h2>Agenda</h2><p>Calendario académico</p></div><CalendarDays size={23}/></div><div className="calendar-placeholder"><CalendarDays size={30}/><strong>Calendario pendiente de conexión</strong><span>Los eventos y fechas se cargarán desde Alexia cuando tengamos acceso autorizado.</span></div></div>
              ) : (
                <EmptyState title={`Sección ${active}`} description="Estamos preparando esta sección para conservar las opciones y el contenido de la plataforma original." />
              )}
            </>
          )}
          <footer className="page-footer"><span>Alexia Mobile · Proyecto independiente</span><span>Datos reales: conexión pendiente</span></footer>
        </div>
      </section>

      <nav className="bottom-nav" aria-label="Navegación móvil">
        {[{ name: "Inicio" as Section, icon: Home }, { name: "Mis áreas" as Section, icon: GraduationCap }, { name: "Agenda" as Section, icon: CalendarDays }, { name: "Comunicación" as Section, icon: MessageSquare }, { name: "Más" as const, icon: MoreHorizontal }].map(({ name, icon: Icon }) => (
          <button key={name} className={`bottom-item ${active === name ? "selected" : ""}`} onClick={() => name === "Más" ? setMenuOpen(true) : choose(name)}><Icon size={20}/><span>{name}</span></button>
        ))}
      </nav>
    </main>
  );
}
