import { useEffect, useState } from 'react'
import { activites, circuits, credits, culture, lieux, secteurs, services, trouver, types } from './data.js'

const img = (nom) => `./img/${nom}.jpg`
const aller = (page) => { location.hash = page }
const normal = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ')

function usePage() {
  const lire = () => location.hash.slice(1) || 'accueil'
  const [page, setPage] = useState(lire)
  useEffect(() => {
    const f = () => { setPage(lire()); scrollTo(0, 0) }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  return page
}

function useSejour() {
  const [sejour, setSejour] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sejour') || '[]').filter(trouver) } catch { return [] }
  })
  useEffect(() => { try { localStorage.setItem('sejour', JSON.stringify(sejour)) } catch { /* stockage indisponible */ } }, [sejour])
  return [sejour, setSejour]
}

function Carte({ lieu }) {
  return (
    <a className="carte" href={'#' + lieu.id}>
      <div className="cadre"><img src={img(lieu.photos[0])} alt="" />{lieu.type && <span>{lieu.type}</span>}</div>
      <h3>{lieu.nom}</h3>
      <p>{lieu.court}</p>
    </a>
  )
}

function Accueil({ chercher, setSejour }) {
  const [mot, setMot] = useState('')
  const [n, setN] = useState(0)
  const fonds = ['ouzoud-1', 'vallee-1', 'ahansal-1', 'imsfrane-1']
  useEffect(() => { const t = setInterval(() => setN((x) => (x + 1) % fonds.length), 6000); return () => clearInterval(t) }, [])
  return (
    <>
      <section className="hero">
        {fonds.map((f, i) => <img key={f} src={img(f)} alt="" className={i === n ? 'vu' : ''} />)}
        <div className="large">
          <h1>Découvrez la province d’Azilal</h1>
          <p>Les lieux, les infos pratiques et les services au même endroit.</p>
          <form onSubmit={(e) => { e.preventDefault(); chercher(mot) }}>
            <input id="mot" type="search" value={mot} onChange={(e) => setMot(e.target.value)} placeholder="Une cascade, un lac, un village…" aria-label="Rechercher un lieu" autoComplete="off" />
            <button className="fort">Chercher</button>
          </form>
        </div>
      </section>
      <section className="large bloc">
        <div className="titre"><h2>À voir en premier</h2><a className="lien" href="#lieux">Voir tous les lieux</a></div>
        <div className="grille">{['bin-el-ouidane', 'ait-bouguemez', 'iouaridene', 'zaouiat-ahansal'].map((id) => <Carte key={id} lieu={trouver(id)} />)}</div>
      </section>
      <section className="culture">
        <div className="large bloc">
          <div className="titre"><h2>Vivre la culture d’Azilal</h2><a className="lien" href="#culture">Découvrir la culture</a></div>
          <Mosaique />
        </div>
      </section>
      <section className="large bloc">
        <div className="titre"><h2>Bouger en pleine nature</h2><a className="lien" href="#activites">Voir toutes les activités</a></div>
        <div className="grille">{activites.slice(0, 4).map((x) => <Carte key={x.id} lieu={x} />)}</div>
      </section>
      <section className="circuits">
        <div className="large bloc">
          <h2>Des circuits déjà prêts</h2>
          <div className="trois">
            {circuits.map((c) => (
              <article key={c.nom} style={{ backgroundImage: `linear-gradient(#04434a22, #04434af2 78%), url(${img(trouver(c.etapes[0]).photos[0])})` }}>
                <h3>{c.nom}</h3>
                <p>{c.etapes.length} jours : {c.etapes.map((id) => trouver(id).nom).join(', ')}</p>
                <button onClick={() => { setSejour(c.etapes); aller('sejour') }}>Choisir ce circuit</button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function Mosaique() {
  return (
    <div className="mosaique">{culture.map((c) => (
      <a key={c.id} href={'#' + c.id}><img src={img(c.photos[0])} alt="" /><div><h3>{c.nom}</h3><p>{c.court}</p></div></a>
    ))}</div>
  )
}

function Activites() {
  return (
    <section className="large bloc">
      <h1>Les activités</h1>
      <p className="doux">Marcher, grimper, pagayer : choisissez votre façon de découvrir la province.</p>
      <div className="grille large3">{activites.map((x) => <Carte key={x.id} lieu={x} />)}</div>
    </section>
  )
}

function Culture() {
  return (
    <section className="large bloc">
      <h1>La culture d’Azilal</h1>
      <p className="doux">Mariages, tenues, danses et souks des villages amazighs.</p>
      <Mosaique />
    </section>
  )
}

// Page d'une activité ou d'un sujet de culture
function Article({ sujet, retour }) {
  const [photo, setPhoto] = useState(sujet.photos[0])
  return (
    <>
      <section className="couverture">
        <img key={photo} src={img(photo)} alt={sujet.legende || sujet.nom} />
        <div className="large"><h1>{sujet.nom}</h1><p>{sujet.court}</p></div>
      </section>
      <section className={'large deux' + (sujet.infos ? '' : ' seul')}>
        <div>
          {sujet.infos && sujet.photos.length > 1 && <div className="vignettes">{sujet.photos.map((p, i) => <button key={p} aria-pressed={p === photo} aria-label={`Photo ${i + 1}`} onClick={() => setPhoto(p)}><img src={img(p)} alt="" /></button>)}</div>}
          <p className="texte">{sujet.texte}</p>
          <a className="bouton" href={'#' + retour[0]}>{retour[1]}</a>
          {sujet.legende && <p className="legende">{sujet.legende}</p>}
        </div>
        {sujet.infos && <dl>{sujet.infos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>}
      </section>
      {(sujet.etapes || sujet.fiches) && (
        <section className="culture">
          <div className="large bloc">
            <h2>{sujet.titre}</h2>
            {sujet.etapes && <ol className="etapes">{sujet.etapes.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>}
            {sujet.fiches && <div className="trois tenues">{sujet.fiches.map(([p, a, b]) => <div key={a}><div className="cadre"><img src={img(p)} alt="" /></div><h3>{a}</h3><p>{b}</p></div>)}</div>}
            {sujet.note && <p className="aparte">{sujet.note}</p>}
          </div>
        </section>
      )}
      {sujet.lieux.length > 0 && (
        <section className="large bloc">
          <h2 className="avant">Où le vivre</h2>
          <div className="grille">{sujet.lieux.map((id) => <Carte key={id} lieu={trouver(id)} />)}</div>
        </section>
      )}
    </>
  )
}

function Lieux({ filtre, setFiltre }) {
  const { mot, type, secteur } = filtre
  const mots = normal(mot).split(/\s+/).filter(Boolean).map((m) => (m.length > 4 ? m.replace(/s$/, '') : m))
  const resultats = lieux.filter((l) =>
    (type === 'Tout' || l.type === type) && (!secteur || l.secteur === secteur) &&
    mots.every((m) => normal([l.nom, l.court, l.type, l.secteur, l.texte, ...l.infos.flat()].join(' ')).includes(m)))
  const changer = (x) => setFiltre({ ...filtre, ...x })
  return (
    <section className="large bloc">
      <h1>Les lieux à visiter</h1>
      <div className="barre">
        <input id="recherche" type="search" value={mot} onChange={(e) => changer({ mot: e.target.value })} placeholder="Rechercher un lieu" aria-label="Rechercher un lieu" autoComplete="off" />
        <div className="puces">{types.map((t) => <button key={t} aria-pressed={t === type} onClick={() => changer({ type: t })}>{t}</button>)}</div>
        <select id="secteur" value={secteur} onChange={(e) => changer({ secteur: e.target.value })} aria-label="Secteur">
          <option value="">Tous les secteurs</option>
          {secteurs.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <p className="doux" aria-live="polite">{resultats.length ? `${resultats.length} ${resultats.length > 1 ? 'lieux' : 'lieu'}` : 'Aucun lieu trouvé. Essayez un autre mot ou un autre filtre.'}</p>
      <div className="grille">{resultats.map((l) => <Carte key={l.id} lieu={l} />)}</div>
    </section>
  )
}

function Fiche({ lieu, sejour, setSejour }) {
  const [photo, setPhoto] = useState(lieu.photos[0])
  const dedans = sejour.includes(lieu.id)
  return (
    <>
      <section className="couverture">
        <img key={photo} src={img(photo)} alt={lieu.nom} />
        <div className="large"><h1>{lieu.nom}</h1><p>{lieu.court}</p></div>
      </section>
      <section className="large deux">
        <div>
          {lieu.photos.length > 1 && <div className="vignettes">{lieu.photos.map((p, i) => <button key={p} aria-pressed={p === photo} aria-label={`Photo ${i + 1}`} onClick={() => setPhoto(p)}><img src={img(p)} alt="" /></button>)}</div>}
          <p className="texte">{lieu.texte}</p>
          <div className="actions">
            <button className={dedans ? '' : 'fort'} onClick={() => setSejour(dedans ? sejour.filter((x) => x !== lieu.id) : [...sejour, lieu.id])}>{dedans ? 'Retirer du séjour' : 'Ajouter à mon séjour'}</button>
            <a className="bouton" target="_blank" rel="noopener" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(lieu.nom + ' Azilal Maroc')}>Voir sur la carte</a>
          </div>
        </div>
        <dl>{lieu.infos.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </section>
      <section className="services">
        <div className="large bloc">
          <h2>Services à proximité</h2><p className="note">Exemples fictifs pour la démonstration</p>
          <div className="trois">{services.map(([a, b]) => <div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
        </div>
      </section>
    </>
  )
}

function Sejour({ sejour, setSejour }) {
  const monter = (i) => { const s = [...sejour]; s.splice(i - 1, 0, s.splice(i, 1)[0]); setSejour(s) }
  return (
    <section className="large bloc">
      <h1>Mon séjour</h1>
      {!sejour.length ? (
        <div className="vide"><h2>Votre séjour est vide</h2><p>Choisissez un premier lieu à visiter.</p><a className="bouton fort" href="#lieux">Voir les lieux</a></div>
      ) : (
        <>
          <p className="doux">{sejour.length} {sejour.length > 1 ? 'lieux' : 'lieu'}, un lieu par jour. Changez l’ordre comme vous voulez.</p>
          {sejour.map((id, i) => {
            const l = trouver(id)
            return (
              <div className="jour" key={id}>
                <b>Jour {i + 1}</b>
                <a href={'#' + id}><img src={img(l.photos[0])} alt={l.nom} /></a>
                <div><h3>{l.nom}</h3><p>{l.court}</p></div>
                <div className="actions">{i > 0 && <button onClick={() => monter(i)}>Monter</button>}<button onClick={() => setSejour(sejour.filter((x) => x !== id))}>Retirer</button></div>
              </div>
            )
          })}
        </>
      )}
    </section>
  )
}

function Credits() {
  return (
    <section className="large bloc">
      <h1>Crédits photos</h1>
      <p className="doux">Photos de Wikimedia Commons, recadrées.</p>
      <ul className="credits">{credits.map(([quoi, qui, licence, url]) => <li key={quoi}><a href={url} target="_blank" rel="noopener">{quoi}</a><span>{qui}, {licence}</span></li>)}</ul>
    </section>
  )
}

export default function App() {
  const page = usePage()
  const [sejour, setSejour] = useSejour()
  const [filtre, setFiltre] = useState({ mot: '', type: 'Tout', secteur: '' })
  const lieu = trouver(page)
  const activite = activites.find((x) => x.id === page)
  const sujet = culture.find((x) => x.id === page)
  const actif = lieu ? 'lieux' : activite ? 'activites' : sujet ? 'culture' : page
  let vue = <Accueil setSejour={setSejour} chercher={(mot) => { setFiltre({ mot, type: 'Tout', secteur: '' }); aller('lieux') }} />
  if (lieu) vue = <Fiche key={lieu.id} lieu={lieu} sejour={sejour} setSejour={setSejour} />
  else if (activite) vue = <Article key={page} sujet={activite} retour={['activites', 'Toutes les activités']} />
  else if (sujet) vue = <Article key={page} sujet={sujet} retour={['culture', 'Toute la culture']} />
  else if (page === 'activites') vue = <Activites />
  else if (page === 'culture') vue = <Culture />
  else if (page === 'lieux') vue = <Lieux filtre={filtre} setFiltre={setFiltre} />
  else if (page === 'sejour') vue = <Sejour sejour={sejour} setSejour={setSejour} />
  else if (page === 'credits') vue = <Credits />
  return (
    <>
      <header><div className="large">
        <a className="logo" href="#accueil"><span aria-hidden="true">ⴰⵣⵉⵍⴰⵍ</span>Discover Azilal’s Areas</a>
        <nav>{[['accueil', 'Accueil'], ['lieux', 'Lieux'], ['activites', 'Activités'], ['culture', 'Culture'], ['sejour', 'Mon séjour']].map(([id, t]) => <a key={id} href={'#' + id} className={actif === id ? 'ici' : ''}>{t}{id === 'sejour' && <b>{sejour.length}</b>}</a>)}</nav>
      </div></header>
      <main key={page}>{vue}</main>
      <footer><div className="large"><p>Projet de synthèse, version de démonstration. Distances et chiffres approximatifs.</p><a href="#credits">Crédits photos</a></div></footer>
    </>
  )
}
