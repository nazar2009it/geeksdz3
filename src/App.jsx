import CharactersList from "./components/CharactersList";

export default function App() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
      <h1>Rick & Morty Characters</h1>
      <CharactersList />
    </div>
  );
}
