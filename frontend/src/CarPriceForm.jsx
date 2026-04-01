import { useState } from "react";
import axios from "axios";

export default function CarPriceForm() {
  const [form, setForm] = useState({
    vehicle_age: "",
    km_driven: "",
    mileage: "",
    engine: "",
    max_power: "",
    seats: "",
    brand: "Hyundai",
    fuel: "Petrol",
    seller: "Individual",
    transmission: "Manual"
  });

  const [price, setPrice] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // convert to model format
    let data = {
      vehicle_age: Number(form.vehicle_age),
      km_driven: Number(form.km_driven),
      mileage: Number(form.mileage),
      engine: Number(form.engine),
      max_power: Number(form.max_power),
      seats: Number(form.seats),

      [`brand_${form.brand}`]: 1,
      [`fuel_type_${form.fuel}`]: 1,
      [`seller_type_${form.seller}`]: 1,
      [`transmission_type_${form.transmission}`]: 1
    };

    const res = await axios.post("http://127.0.0.1:5000/predict", data);
    setPrice(res.data.price);
  };

  return (
    <div className="container">
      <h2>🚗 Car Price Predictor</h2>

      <form onSubmit={handleSubmit}>
        <input name="vehicle_age" placeholder="Vehicle Age" onChange={handleChange} required />
        <input name="km_driven" placeholder="KM Driven" onChange={handleChange} required />
        <input name="mileage" placeholder="Mileage" onChange={handleChange} required />
        <input name="engine" placeholder="Engine (CC)" onChange={handleChange} required />
        <input name="max_power" placeholder="Max Power" onChange={handleChange} required />
        <input name="seats" placeholder="Seats" onChange={handleChange} required />

        <select name="brand" onChange={handleChange}>
          <option>Hyundai</option>
          <option>Maruti</option>
          <option>Honda</option>
          <option>Toyota</option>
          <option>BMW</option>
        </select>

        <select name="fuel" onChange={handleChange}>
          <option>Petrol</option>
          <option>Diesel</option>
        </select>

        <select name="seller" onChange={handleChange}>
          <option>Individual</option>
          <option>Trustmark Dealer</option>
        </select>

        <select name="transmission" onChange={handleChange}>
          <option>Manual</option>
          <option>Automatic</option>
        </select>

        <button type="submit">Predict Price</button>
      </form>

      {price && (
        <h3 className="result">💰 Estimated Price: ₹{price} Lakhs</h3>
      )}
    </div>
  );
}