import { useParams } from "react-router-dom";
import PageHero from "../components/common/PageHero";

const attributeRows = [
  ["Strength", 14],
  ["Dexterity", 12],
  ["Constitution", 13],
  ["Intelligence", 10],
  ["Wisdom", 15],
  ["Charisma", 18],
] as const;

export default function CharacterSheetPage() {
  const { characterId } = useParams();

  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Character sheet"
        title={`Editing ${characterId ?? "your character"}`}
        description="This page is intentionally separate from the list page so sheet-specific components and forms can evolve without bloating the rest of the interface."
      />

      <section className="sheet-grid">
        <article className="card-surface">
          <h3>Core stats</h3>
          <ul className="stat-list">
            {attributeRows.map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
        </article>

        <article className="card-surface">
          <h3>Notes</h3>
          <p>
            Reserve this area for spells, inventory, quest notes, and future API-backed editing
            components.
          </p>
        </article>
      </section>
    </div>
  );
}