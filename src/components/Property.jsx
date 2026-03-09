import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProperty } from "../api";
import useEvaluationStore from "../useEvaluationStore";

function Property({ property, onUpdate }) {
  const navigate = useNavigate();
  const [showEval, setShowEval] = useState(false);
  const [note, setNote] = useState(1);

  const { addEvaluation, getAverage, evaluations } = useEvaluationStore();
  const average = getAverage(property.id);
  const hasEvals = (evaluations[property.id] || []).length > 0;

  const handleReserve = async () => {
    const updatedProperty = { ...property, views: property.views + 1 };
    await updateProperty(property.id, updatedProperty);
    onUpdate();
    navigate("/reserve", { state: { property: updatedProperty } });
  };

  const handleAjouter = () => {
    addEvaluation(property.id, Number(note));
    console.log(`Rating: ${note}`);
    const newAverage = getAverage(property.id);
    if (newAverage > 4.5) {
      alert("Propriété excellente !");
    }
  };

  return (
    <div className="card text-center mb-3 p-3">
      {hasEvals && (
        <p><strong>Moyenne des notes: {average.toFixed(1)}</strong></p>
      )}
      <h5>{property.name}</h5>
      <p><strong>Adresse:</strong> {property.address}</p>
      <p><strong>Prix:</strong> {property.price} DT</p>
      <p><strong>Nombre de Vue:</strong> {property.views}</p>
      {property.available && (
        <button className="btn btn-primary btn-sm mb-2" onClick={handleReserve}>
          Réserver la propriété
        </button>
      )}
      <button
        className="btn btn-secondary btn-sm"
        onClick={() => setShowEval(!showEval)}
      >
        Ajouter une évaluation
      </button>
      {showEval && (
        <div className="mt-2">
          <select
            className="form-select w-auto mx-auto"
            value={note}
            onChange={e => setNote(e.target.value)}
          >
            {[1, 2, 3, 4, 5].map(n => (
              <option key={n} value={n}>Note: {n}</option>
            ))}
          </select>
          <button className="btn btn-success btn-sm mt-2" onClick={handleAjouter}>
            Ajouter
          </button>
        </div>
      )}
    </div>
  );
}

export default Property;