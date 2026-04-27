import { useState } from "react";

export default function Upload({ label, onUpload, accepted = "*" }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    try {
      await onUpload(file);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-primary/20 bg-card p-5 shadow-xl">
      <p className="mb-3 font-semibold text-textMain">{label}</p>
      <input type="file" accept={accepted} onChange={(event) => setFile(event.target.files?.[0] || null)} className="text-textSecondary" />
      <button
        onClick={handleUpload}
        disabled={!file || loading}
        className="ml-3 rounded-lg bg-gradient-to-r from-primary to-accent px-4 py-2 text-sm font-semibold text-textMain transition-all duration-300 hover:shadow-lg disabled:opacity-60"
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
      {file && <p className="mt-2 text-sm text-textSecondary">Selected: {file.name}</p>}
    </div>
  );
}
