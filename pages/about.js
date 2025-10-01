import Link from 'next/link'
export default function About(){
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
          <h1>About CatSpot</h1>
          <p>CatSpot is a demo marketplace showcasing a simple listings layout. This site is provided as a clean, non-copyrighted recreation for your project.</p>
        </section>
      </main>

      <footer className="footer">
        <div className="container">© CatSpot — Demo.</div>
      </footer>
    </div>
  )
}
