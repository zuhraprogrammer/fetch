import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [compyuter, setCompyuter] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://682858716b7628c52912ff44.mockapi.io/pc")
      .then((response) => {
        if (!response.ok) throw new Error("Yuklashda xatolik");
        return response.json();
      })
      .then((data) => setCompyuter(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h1>Sahifa yuklanmoqda...</h1>;
  if (error) return <h1>Xatolik yuz berdi: {error.message}</h1>;

  return (
    <div>
      <h1>Kompyuterlar</h1>
      <div className="container">
        {compyuter.map((l) => (
          <div className="card" key={l.id}>
            <img src={l.avatar} alt={l.name} />
            <h2>{l.name}</h2>
            <h3>{l.memory}</h3>
            <h4>{l.cucly}</h4>
            <h4>${l.price}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}
o
