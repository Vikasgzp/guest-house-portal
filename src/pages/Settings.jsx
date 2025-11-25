// src/pages/Settings.jsx
import { useState, useEffect } from "react";
import { useSettings, useUpdateSettings } from "../api/settings";

function Settings() {
  const { data, isLoading, isError } = useSettings();
  const { mutate: saveSettings, isPending: isSaving } = useUpdateSettings();
  const [formData, setFormData] = useState({
    taxPercent: 0,
    breakfastPrice: 0,
    lunchPrice: 0,
    dinnerPrice: 0,
  });

  useEffect(() => {
    if (data) {
      setFormData({
        taxPercent: data.taxPercent,
        breakfastPrice: data.breakfastPrice,
        lunchPrice: data.lunchPrice,
        dinnerPrice: data.dinnerPrice,
      });
    }
  }, [data]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: Number(value),
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    saveSettings(formData);
  }

  if (isLoading) return <p>Loading settings...</p>;
  if (isError) return <p>Failed to load settings.</p>;

  return (
    <div className="page">
      <div className="page__header">
        <h2>Settings</h2>
        <p>Configure basic pricing for the guest house.</p>
      </div>

      <section className="card">
        <h3>Pricing configuration</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Tax percentage (%)
            <input
              type="number"
              name="taxPercent"
              value={formData.taxPercent}
              onChange={handleChange}
              min="0"
            />
          </label>

          <label>
            Breakfast price (₹)
            <input
              type="number"
              name="breakfastPrice"
              value={formData.breakfastPrice}
              onChange={handleChange}
              min="0"
            />
          </label>

          <label>
            Lunch price (₹)
            <input
              type="number"
              name="lunchPrice"
              value={formData.lunchPrice}
              onChange={handleChange}
              min="0"
            />
          </label>

          <label>
            Dinner price (₹)
            <input
              type="number"
              name="dinnerPrice"
              value={formData.dinnerPrice}
              onChange={handleChange}
              min="0"
            />
          </label>

          <button className="btn" type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save settings"}
          </button>
        </form>
      </section>
    </div>
  );
}

export default Settings;
