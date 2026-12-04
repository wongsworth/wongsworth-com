import Link from "next/link";

export default function Header() {
  return (
    <header className="mast wrap">
      <Link className="signature" href="/">
        Wongsworth<span>.</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#work">Projects</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/timeline">Timeline</Link>
        <a href="mailto:ben@wongsworth.com">Contact ↗</a>
      </nav>
    </header>
  );
}
