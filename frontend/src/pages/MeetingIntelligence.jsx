import { useState } from "react";
import api from "../services/api";

export default function MeetingIntelligence() {
  const [notes, setNotes] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    if (!notes.trim()) return;

    setLoading(true);

    try {
      const res = await api.post("/meeting/summarize", {
        notes,
      });

      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Backend not running.");
    }

    setLoading(false);
  }

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        AI Meeting Intelligence
      </h1>

      <textarea
        rows={12}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full border rounded-xl p-4"
        placeholder="Paste meeting transcript..."
      />

      <button
        onClick={handleGenerate}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl mt-4"
      >
        {loading ? "Generating..." : "Generate Summary"}
      </button>

      {result && (
        <div className="bg-white rounded-xl shadow p-6 mt-8">

          <h2 className="font-bold text-xl mb-4">
            AI Response
          </h2>

          <pre className="whitespace-pre-wrap">
            {JSON.stringify(result, null, 2)}
          </pre>

        </div>
      )}

    </div>
  );
}