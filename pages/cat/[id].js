import fs from 'fs'
import path from 'path'
import Link from 'next/link'

export default function CatDetail({ cat }) {
  if (!cat) return <p>Cat not found</p>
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

      <main className="container" style={{paddingTop:20}}>
        <div style={{display:'flex',gap:20,flexWrap:'wrap'}}>
          <img src={cat.img} alt={cat.name} style={{width:360,height:360,objectFit:'cover',borderRadius:10}}/>
          <div style={{maxWidth:520}}>
            <h1>{cat.name} <span style={{color:'#666',fontWeight:700}}>{cat.breed}</span></h1>
            <p>{cat.description}</p>
            <p style={{color:'#666'}}>{cat.age} months • {cat.gender} • {cat.location}</p>
            <div style={{marginTop:12}}>
              <a href="/" className="btn">Back to listings</a>
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">© CatSpot — Demo.</div>
      </footer>
    </div>
  )
}

export async function getStaticPaths() {
  const p = path.join(process.cwd(),'data','cats.json')
  const cats = JSON.parse(fs.readFileSync(p,'utf8'))
  const paths = cats.map(c=>({ params: { id: String(c.id) } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const p = path.join(process.cwd(),'data','cats.json')
  const cats = JSON.parse(fs.readFileSync(p,'utf8'))
  const cat = cats.find(c=> String(c.id)=== params.id) || null
  return { props: { cat } }
}
