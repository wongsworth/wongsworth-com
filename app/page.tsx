import Link from "next/link";
import Image from "next/image";
import Updates from "@/components/Updates";

const projects = [
  {
    id: "pnlvid",
    name: "PNLVID",
    preview: "pnlvid",
    status: "Live beta",
    title: "Turn your trades into stories.",
    copy: "I built PNLVID so traders can turn a coin trade or an NFT flip into a video. Paste a public wallet, see which trades have enough price history to calculate a return, and export the replay.",
    href: "https://pnlvid.com",
    action: "Try the beta",
  },
  {
    id: "tokenchasers",
    name: "TokenChasers",
    preview: "tokenchasers-minted",
    status: "Minted out",
    title: "A cast of characters for crypto.",
    copy: "I created a collection of 1,000 character portraits on Ethereum and ran its launch. The free mint filled on December 6. All 1,000 portraits are now revealed, and anyone can use or remix the artwork.",
    href: "https://tokenchasers.com",
    action: "Explore the collection",
  },
  {
    id: "showments",
    name: "Showments",
    preview: "showments-passport",
    status: "Private iPhone testing",
    title: "A passport for the shows you’ve seen.",
    copy: "After 500+ concerts, I wanted a better answer to “When did I see that band?” I built a concert journal where I can log shows, turn photos and clips into concert cards, and search my Passport offline.",
  },
];

export default function Home() {
  return (
    <div className="portfolio wrap">
      <section className="hero">
        <div className="intro">
          <p className="eyebrow">
            Ben Wong <span>/</span> Toronto, Canada
          </p>
          <h1>
            I build products,
            <br />
            publish stories,
            <br />
            and grow <em>audiences.</em>
          </h1>
          <p>
            I run Wongsworth Media Group Inc., my one-person company. I bring
            agency experience and years of independent publishing to the
            products I’m building with AI today.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore my work ↓
            </a>
            <a href="mailto:ben@wongsworth.com">Get in touch ↗</a>
          </div>
        </div>
        <a href="#tokenchasers" className="feature">
          <Image
            priority
            src="/work/character-wall.jpg"
            width={720}
            height={602}
            alt="Character artwork from my TokenChasers collection"
          />
          <span>
            TokenChasers <small>Collection artwork ↘</small>
          </span>
        </a>
      </section>
      <section className="sifter" aria-labelledby="sifter-heading">
        <div className="sifter-head">
          <h2 id="sifter-heading">TwistedSifter</h2>
          <span>Founder & solo operator · 2009–2021</span>
        </div>
        <dl className="numbers">
          <div>
            <dt>Website visitors</dt>
            <dd>250M+</dd>
          </div>
          <div>
            <dt>Posts I published</dt>
            <dd>10,000+</dd>
          </div>
          <div>
            <dt>Social subscribers</dt>
            <dd>500K+</dd>
          </div>
        </dl>
        <p>
          I ran editorial, social, SEO, partnerships, and monetization from
          launch through the acquisition by Evertwist LLC in December 2021.
        </p>
      </section>
      <section id="work" className="section">
        <h2>Recent projects</h2>
        <div className="projects">
          {projects.map((p) => (
            <article key={p.id} id={p.id}>
              <video
                aria-label={p.name + " project preview"}
                preload="none"
                controls
                playsInline
                poster={"/work/" + p.preview + ".jpg"}
                src={"/work/" + p.preview + ".mp4"}
              />
              <div className="project-label">
                <h3>{p.name}</h3>
                <span>{p.status}</span>
              </div>
              <h4>{p.title}</h4>
              <p>{p.copy}</p>
              {p.href && <a href={p.href}>{p.action} ↗</a>}{" "}
              {p.id === "tokenchasers" && (
                <a href="https://opensea.io/collection/tokenchasers/overview">
                  OpenSea ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <section id="experience" className="section split">
        <div>
          <h2>Experience</h2>
          <a href="https://www.linkedin.com/in/wongbm/">
            Full résumé on LinkedIn ↗
          </a>
        </div>
        <div className="career">
          <h3>Founder & Independent Operator</h3>
          <p>
            Through Wongsworth Media Group I build products and publish across
            channels. Recent work includes Toronto Realty Report, an editorial
            project for GTA realtors, and Property Relay, a maintenance service
            for landlords.
          </p>
          <h3>Head of Digital Strategy · Inventa</h3>
          <small>December 2010 – January 2012</small>
          <p>
            I led digital strategy on national and regional campaigns, working
            with developers, creatives, and on-site teams. Earlier, I managed
            client accounts at Vortex Mobile and OSL Marketing.
          </p>
          <h3>McMaster University</h3>
          <p>
            Honours Bachelor of Commerce, minor in English Studies.
            International business exchange at Tecnológico de Monterrey.
          </p>
        </div>
      </section>
      <section className="section split">
        <div>
          <h2>Latest updates</h2>
          <Link href="/timeline">Full timeline →</Link>
        </div>
        <Updates />
      </section>
      <section className="section contact">
        <h2>Get in touch</h2>
        <p>
          I’m open to roles where I can build, create, and grow an audience. I’d
          also love to hear from people interested in one of my projects.
        </p>
        <a href="mailto:ben@wongsworth.com">ben@wongsworth.com ↗</a>
      </section>
    </div>
  );
}
