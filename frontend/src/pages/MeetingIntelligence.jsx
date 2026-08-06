import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { summarizeMeeting } from "../services/meetingService";

export default function MeetingIntelligence() {

  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {

    if (!notes.trim()) {
      alert("Please paste the meeting transcript.");
      return;
    }

    try {

      setLoading(true);

      const response = await summarizeMeeting(notes);

      setSummary(response.summary);

    } catch (error) {

      console.error(error);

      alert("Unable to generate summary.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <MainLayout>

      <div className="space-y-6">

        <h1 className="text-3xl font-bold">

          Meeting Intelligence

        </h1>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-4">

              Today's Meetings

            </h2>

            <p>09:30 AM - Sprint Planning</p>
            <p>02:00 PM - Client Review</p>
            <p>04:30 PM - Architecture Discussion</p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-semibold mb-4">

              Meeting Transcript

            </h2>

            <textarea
              className="w-full h-56 border rounded-lg p-3"
              placeholder="Paste meeting transcript here..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              {loading ? "Generating..." : "Generate AI Summary"}
            </button>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4">

            AI Summary

          </h2>

          <p>

            {summary || "No summary generated yet."}

          </p>

        </div>

      </div>

    </MainLayout>

  );

}