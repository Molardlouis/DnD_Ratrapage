import { Link } from "react-router-dom";
import PageHero from "../components/common/PageHero";

const sampleCharacters = [
  {
    id: "lyra",
    name: "Lyra Stormquill",
    race: "Half-Elf",
    characterClass: "Bard",
    level: 5,
  },
  {
    id: "torvin",
    name: "Torvin Emberforge",
    race: "Dwarf",
    characterClass: "Cleric",
    level: 4,
  },
  {
    id: "vesper",
    name: "Vesper Nightglass",
    race: "Tiefling",
    characterClass: "Warlock",
    level: 6,
  },
];

export default function CharactersPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Characters"
        title="Character pages can stay independent"
        description="The character list and the character sheet are separate pages, both fed by reusable cards and layout primitives."
      />

      <section className="character-grid">
        {sampleCharacters.map((character) => (
          <article key={character.id} className="card-surface character-card">
            <p className="eyebrow">Level {character.level}</p>
            <h3>{character.name}</h3>
            <p>
              {character.race} {character.characterClass}
            </p>
            <Link className="inline-link" to={`/characters/${character.id}`}>
              Open character sheet
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}