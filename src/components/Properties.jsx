import { useEffect, useState } from "react";
import { getProperties } from "../api";
import Property from "./Property";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const fetchProperties = () => {
    getProperties().then(res => setProperties(res.data));
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const filtered = properties.filter(p => {
    const min = minPrice === "" || p.price >= Number(minPrice);
    const max = maxPrice === "" || p.price <= Number(maxPrice);
    return min && max;
  });

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold">Liste des propriétés</h2>
      <div className="d-flex gap-2 mb-3">
        <input
          type="number"
          className="form-control"
          placeholder="Prix minimum"
          value={minPrice}
          onChange={e => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          className="form-control"
          placeholder="Prix maximum"
          value={maxPrice}
          onChange={e => setMaxPrice(e.target.value)}
        />
      </div>
      {filtered.map(p => (
        <Property key={p.id} property={p} onUpdate={fetchProperties} />
      ))}
    </div>
  );
}

export default Properties;