import CardImage from '../components/CardImage';
import { Link, useParams } from 'react-router-dom';
import { Crown, UserRound, ArrowLeft } from 'lucide-react';

function Shell({ children }) {
  return <main className="min-h-screen bg-slate-950 text-white px-5 py-8"><div className="max-w-5xl mx-auto">
    <nav className="flex items-center justify-between mb-10 border-b border-blue-800 pb-5"><Link to="/" className="font-clash text-2xl text-amber-300 flex items-center gap-2"><Crown /> ROYALE DECKS</Link><Link to="/equipo" className="text-cyan-300 text-sm">¿Quiénes somos?</Link></nav>
    {children}<Link className="inline-flex gap-2 items-center mt-8 px-5 py-3 rounded-xl bg-amber-400 text-slate-950 font-bold" to="/"><ArrowLeft size={18}/> Volver al inicio</Link>
  </div></main>;
}

export function CardDetails({ cards, status }) {
  const { id } = useParams();
  const card = cards.find(c => String(c.id) === id);
  if (!card) return <NotFound />;
  return <Shell><div className="rounded-3xl border border-amber-500/50 bg-slate-900 p-8 grid sm:grid-cols-2 gap-8 items-center">
    <div className="bg-indigo-950 rounded-2xl p-8 flex justify-center"><CardImage src={card.image} alt={card.name} className="h-64 object-contain" /></div>
    <div><p className="text-cyan-300 uppercase text-sm tracking-widest">Ficha de carta</p><h1 className="font-clash text-4xl text-amber-300 my-4">{card.name}</h1>
    <dl className="space-y-4 text-lg"><div>Coste de elixir: <strong className="text-fuchsia-300">{card.elixir}</strong></div><div>Rareza: <strong>{card.rarity}</strong></div><div>Tipo: <strong>{card.type}</strong></div><div>Función: <strong>{card.role}</strong></div></dl>
    <p className="mt-6 text-sm text-slate-400">{status === 'live' ? 'Datos de RoyaleAPI con traducción y función local.' : 'Datos del catálogo local (consulta externa no confirmada).'}</p></div>
  </div></Shell>;
}

const members = [
  {
    "name": "SANCHEZ AVILA EDGAR",
    "bio": "Integrante del equipo escolar de desarrollo de Royale Decks."
  },
  {
    "name": "SALAZAR MEDRANO FELIPE DE JESUS",
    "bio": "Integrante del equipo escolar de desarrollo de Royale Decks."
  },
  {
    "name": "GAONA LUGO JUAN FRANCISCO",
    "bio": "Integrante del equipo escolar de desarrollo de Royale Decks."
  },
  {
    "name": "GOMEZ RIOS JESUS ADRIAN",
    "bio": "Integrante del equipo escolar de desarrollo de Royale Decks."
  }
];
export function About() {
  return <Shell><h1 className="font-clash text-4xl text-amber-300 mb-4">¿Quiénes somos?</h1><p className="text-slate-300 mb-6">Somos un equipo estudiantil que desarrolla Royale Decks para facilitar la consulta de cartas y la creación de mazos de Clash Royale.</p>
    <div className="grid sm:grid-cols-2 gap-4 mb-8"><article className="rounded-2xl bg-slate-900 border border-blue-800 p-6"><h2 className="text-xl font-bold text-cyan-300 mb-2">Objetivo</h2><p>Crear una herramienta intuitiva que permita explorar cartas, comparar su coste y organizar un mazo de hasta ocho cartas.</p></article><article className="rounded-2xl bg-slate-900 border border-blue-800 p-6"><h2 className="text-xl font-bold text-cyan-300 mb-2">¿Por qué RoyaleAPI?</h2><p>Ofrece un catálogo JSON público con rareza, tipo y coste de elixir sin exigir una clave privada.</p></article></div>
    <h2 className="font-clash text-2xl mb-4">Equipo de desarrollo</h2>
    {members.length ? <div className="grid sm:grid-cols-2 gap-4">{members.map(member => <article key={member.name} className="bg-slate-900 rounded-xl border border-blue-800 p-5 flex gap-4"><UserRound className="text-cyan-300" size={40}/><div><h3 className="font-bold">{member.name}</h3><p>{member.bio}</p></div></article>)}</div> : <p className="bg-slate-900 p-5 rounded-xl text-slate-300">Nombres y biografías pendientes de confirmar.</p>}
    <p className="mt-8 text-xs text-slate-400">Proyecto escolar no oficial, sin afiliación con Supercell.</p></Shell>;
}
export function NotFound() {
  return <Shell><div className="text-center py-20 rounded-3xl bg-slate-900 border border-blue-800"><p className="font-clash text-8xl text-amber-400">404</p><h1 className="text-3xl font-bold mt-4">Página no encontrada</h1><p className="text-slate-300 mt-3">La ruta solicitada no existe. Regresa a la colección de cartas.</p></div></Shell>;
}
