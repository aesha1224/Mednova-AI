import { useState } from "react";

export default function Form({ fields, onSubmit, submitLabel = "Submit" }) {
  const initialState = fields.reduce((acc, field) => ({ ...acc, [field.name]: field.defaultValue || "" }), {});
  const [values, setValues] = useState(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (name, value) => setValues((prev) => ({ ...prev, [name]: value }));

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await onSubmit(values);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-primary/20 bg-card p-5 shadow-xl">
      {fields.map((field) => (
        <div key={field.name} className="space-y-1">
          <label className="text-sm font-semibold text-textMain">{field.label}</label>
          <input
            type={field.type || "text"}
            required={field.required ?? true}
            value={values[field.name]}
            onChange={(event) => handleChange(field.name, event.target.value)}
            className="w-full rounded-lg border border-primary/30 bg-background px-3 py-2 text-textMain placeholder:text-textSecondary focus:border-accent focus:outline-none transition-all duration-300"
            placeholder={field.placeholder || ""}
          />
        </div>
      ))}
      <button
        type="submit"
        disabled={loading}
        className="rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-2 font-semibold text-textMain transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 disabled:opacity-60"
      >
        {loading ? "Submitting..." : submitLabel}
      </button>
    </form>
  );
}
