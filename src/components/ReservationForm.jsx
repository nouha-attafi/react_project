import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { updateProperty } from "../api";

const schema = z.object({
  nom: z.string().min(1, "Nom obligatoire"),
  telephone: z.string().min(1, "Téléphone obligatoire"),
  dateDebut: z.string().min(1, "Date de début obligatoire"),
  dateFin: z.string().min(1, "Date de fin obligatoire"),
});

function ReservationForm() {
  const { state } = useLocation();
  const property = state?.property;
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data) => {
    const duree = Math.ceil(
      (new Date(data.dateFin) - new Date(data.dateDebut)) / (1000 * 60 * 60 * 24)
    );
    const prixTotal = duree * property.price;

    updateProperty(property.id, { ...property, available: false }).then(() => {
      setMessage(
        `Mr|Mme ${data.nom} votre réservation pour la propriété ${property.name} est confirmée pour un prix de ${prixTotal} DT.`
      );
      reset();
      setTimeout(() => {
        navigate("/");
      }, 5000);
    });
  };

  return (
    <div className="container mt-4">
      <h5 className="text-center fw-bold">Réserver la propriéte avec ID: {property?.id}</h5>
      <div className="card p-4 mx-auto" style={{ maxWidth: "500px" }}>

        <div className="mb-3">
          <label className="form-label text-center w-100">Nom du locataire :</label>
          <input className="form-control" {...register("nom")} />
          {errors.nom && <p className="text-danger">{errors.nom.message}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label text-center w-100">Numéro de téléphone :</label>
          <input className="form-control" {...register("telephone")} />
          {errors.telephone && <p className="text-danger">{errors.telephone.message}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label text-center w-100">Date de début de la location :</label>
          <input type="date" className="form-control" {...register("dateDebut")} />
          {errors.dateDebut && <p className="text-danger">{errors.dateDebut.message}</p>}
        </div>

        <div className="mb-3">
          <label className="form-label text-center w-100">Date du fin de la location :</label>
          <input type="date" className="form-control" {...register("dateFin")} />
          {errors.dateFin && <p className="text-danger">{errors.dateFin.message}</p>}
        </div>

        {message && (
          <div className="alert alert-success text-center">
            <strong>Récapitulatif de Simulation du prix totale :</strong>
            <p>{message}</p>
          </div>
        )}

        <div className="text-center">
          <button className="btn btn-primary" onClick={handleSubmit(onSubmit)}>
            Valider
          </button>
        </div>

      </div>
    </div>
  );
}

export default ReservationForm;