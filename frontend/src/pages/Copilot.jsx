import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { askCopilot } from "../services/copilotService";

export default function Copilot() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askAI = async () => {

    if (!question.trim()) {
      alert("Please enter a question.");
      return;
    }

    try {

      setLoading(true);

      const response = await askCopilot(question);

      setAnswer(response.answer);

    } catch (error) {

      console.error(error);

      setAnswer("Unable to contact AI service.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <MainLayout>

      <div className="space-y-6">

        <div>

          <h1 className="text-3xl font-bold">
            🤖 AI Project Copilot
          </h1>

          <p className="text-slate-500 mt-2">
            Ask anything about your projects, meetings, RAID, or reports.
          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <textarea
            className="w-full h-40 border rounded-lg p-4"
            placeholder="Example: What are the current project risks?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <button
            onClick={askAI}
            disabled={loading}
            className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {loading ? "Thinking..." : "Ask AI"}
          </button>

        </div>

        <div className="bg-white rounded-xl shadow p-6 min-h-[180px]">

          <h2 className="text-xl font-semibold mb-4">
            AI Response
          </h2>

          {answer ? (

            <div className="whitespace-pre-line text-gray-700">
              {answer}
            </div>

          ) : (

            <div className="text-gray-500">

              Try asking:

              <ul className="list-disc ml-6 mt-3 space-y-2">

                <li>What are the current risks?</li>

                <li>Show today's meeting summary.</li>

                <li>What is the overall project health?</li>

                <li>Generate weekly project status.</li>

              </ul>

            </div>

          )}

        </div>

      </div>

    </MainLayout>

  );

}