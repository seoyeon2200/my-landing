import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home">
            {content.brand}
          </a>
          <nav aria-label={content.navigationLabel}>
            {content.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>
                {content.hero.title}{' '}
                <span className="hero-title-highlight">
                  {content.hero.titleHighlight}
                </span>
              </h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="hero-button" href="#waitlist">
                {content.hero.button}
              </a>
            </div>
            <div className="box-illustration" aria-hidden="true">
              <span className="box-lid" />
              <span className="box-body">
                <span className="box-tape" />
              </span>
            </div>
          </div>
        </section>

        <section className="section pain-section" id="pain-point">
          <div className="container">
            <div className="section-heading">
              <h2>{content.painPoint.title}</h2>
              <p>{content.painPoint.description}</p>
            </div>
            <ul className="pain-list">
              {content.painPoint.items.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section how-section" id="how-it-works">
          <div className="container">
            <div className="section-heading">
              <h2>{content.howItWorks.title}</h2>
            </div>
            <ol className="steps">
              {content.howItWorks.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-number">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container">
            <div className="section-heading">
              <h2>{content.faq.title}</h2>
            </div>
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section audience-section" id="for-who">
          <div className="container">
            <div className="section-heading">
              <h2>{content.forWho.title}</h2>
            </div>
            <div className="audience-grid">
              {content.forWho.cards.map((card, index) => (
                <article key={card.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section open-section" id="open-notice">
          <div className="container open-content">
            <h2>{content.openNotice.title}</h2>
            <p>{content.openNotice.description}</p>
          </div>
        </section>

        <section className="section waitlist-section" id="waitlist">
          <div className="container">
            <Waitlist />
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <span>{content.footer}</span>
        </div>
      </footer>
    </>
  )
}

export default App
