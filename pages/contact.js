import Link from 'next/link'
export default function Contact(){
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
          <h1>Contact</h1>
          <p>We included both Netlify Forms markup (works on static export) and a demo API route for dynamic deploys.</p>
        </section>

        <section style={{maxWidth:640}}>
          <form name="contact" method="POST" data-netlify="true">
            <input type="hidden" name="form-name" value="contact" />
            <div style={{marginBottom:8}}>
              <label>Name</label><br/>
              <input className="input" name="name" required />
            </div>
            <div style={{marginBottom:8}}>
              <label>Email</label><br/>
              <input className="input" name="email" type="email" required />
            </div>
            <div style={{marginBottom:8}}>
              <label>Message</label><br/>
              <textarea className="input" name="message" rows="6" required></textarea>
            </div>
            <div><button className="btn" type="submit">Send</button></div>
          </form>

          <p style={{marginTop:12,color:'#666'}}>If deployed to Vercel and you prefer backend handling, POST to <code>/api/contact</code> — an example API route is included.</p>
        </section>
      </main>

      <footer className="footer">
        <div className="container">© CatSpot — Demo.</div>
      </footer>
    </div>
  )
}
