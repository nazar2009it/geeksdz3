import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCharacters } from "../features/charactersSlice";


export default function CharactersList() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.characters);

  useEffect(() => {
    dispatch(fetchCharacters(1));
  }, [dispatch]);

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p style={{ color: "crimson" }}>Ошибка: {error}</p>;

  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
      {list.map((c) => (
        <div
          key={c.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: 12,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <img src={c.image} alt={c.name} style={{ width: "100%", display: "block" }} />
          <div style={{ padding: 12 }}>
            <h3 style={{ margin: "0 0 8px" }}>{c.name}</h3>
            <div>Gender: <b>{c.gender}</b></div>
            <div>
              Species/Type: <b>{c.type?.trim() ? c.type : c.species}</b>
            </div>

            {/* по желанию ещё пару полей */}
            <div>Status: <b>{c.status}</b></div>
          </div>
        </div>
      ))}
    </div>
  );
}
