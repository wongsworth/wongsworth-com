import { updates } from "@/content/updates";

export default function Updates() {
  return (
    <ul className="updates">
      {updates.map((update) => (
        <li key={update.title}>
          <span>{update.date}</span>
          <a href={update.href}>{update.title} ↗</a>
        </li>
      ))}
    </ul>
  );
}
