import fs from 'fs'
import path from 'path'
import Link from 'next/link'
import {useState, useEffect} from 'react'

export default function Home({ cats }) {
  const [q, setQ] = useState('')
  const [breed, setBreed] = useState('')
  const [gender, setGender] = useState('')
  const [age, setAge] = useState('')

  const breeds = Array.from(new Set(cats.map(c=>c.breed))).sort()

  function filterCats() {
    return cats.filter(c=>{
      if (q && ! (c.name.toLowerCase().includes(q.toLowerCase()) || c.breed.toLowerCase().includes(q.toLowerCase()))) return false
      if (breed && c.breed !== breed) return false
      if (gender && c.gender !== gender) return false
      if (age) {
        if (age==='0-6' && !(c.age<=6)) return false
        if (age==='7-12' && !(c.age>=7 && c.age<=12)) return false
        if (age==='13-24' && !(c.age>=13 && c.age<=24)) return false
        if (age==='25+' && !(c.age>=25)) return false
      }
      return true
    })
  }

  return (
    <div>
      <header className="header">
        <div className="container inner">
          <div className="brand">CatSpot</div>
          <nav className="nav">
            <Link href="/"><a>Home</a></Link>
            <Link href="/about"><a>About</a></Link>
            <Link href="/contact"><a>Contact</a></Link>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <h1>Find your perfect cat</h1>
          <p>Browse available cats, filter by breed, age, gender and search by name.</p>
        </section>

        <section className="filter-group">
          <div className="form-row">
            <input className="input" placeholder="Search name or breed..." value={q} onChange={e=>setQ(e.target.value)}/>
            <select value={breed} onChange={e=>setBreed(e.target.value)}>
              <option value=''>All breeds</option>
              {breeds.map(b=> <option key={b} value={b}>{b}</option>)}
            </select>
            <select value={gender} onChange={e=>setGender(e.target.value)}>
              <option value=''>Any gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
            <select value={age} onChange={e=>setAge(e.target.value)}>
              <option value=''>Any age</option>
              <option value='0-6'>0–6 months</option>
              <option value='7-12'>7–12 months</option>
              <option value='13-24'>13–24 months</option>
              <option value='25+'>25+ months</option>
            </select>
          </div>
        </section>

        <section className="grid" style={{marginTop:18}}>
          {filterCats().length===0 && <p>No cats match your filters.</p>}
          {filterCats().map(cat=> (
            <article className="card" key={cat.id}>
              <img src={cat.img} alt={cat.name} />
              <div className="body">
                <h3>{cat.name} <span style={{color:'#666',fontWeight:700}}> {cat.breed}</span></h3>
                <p>{cat.description}</p>
                <p style={{color:'#888'}}>{cat.age} months • {cat.location}</p>
                <Link href={`/cat/${cat.id}`}><a className="btn">View</a></Link>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="footer">
        <div className="container">© CatSpot — Demo. Replace images and copy for production.</div>
      </footer>
    </div>
  )
}

export async function getStaticProps() {
  const p = path.join(process.cwd(),'data','cats.json')
  const cats = JSON.parse(fs.readFileSync(p,'utf8'))
  return { props: { cats } }
}
