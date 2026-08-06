import { useState } from "react";
import { getMitigation } from "../../services/aiService";

export default function AISuggestions() {

    const [risk, setRisk] = useState("");

    const [suggestion, setSuggestion] = useState("");

    async function generateSuggestion() {

        if (!risk) return;

        const data = await getMitigation(risk);

        setSuggestion(data.suggestion);

    }

    return (

        <div className="bg-white rounded-xl shadow p-6">

            <h2 className="text-xl font-bold mb-4">

                🤖 AI Risk Mitigation

            </h2>

            <select
                value={risk}
                onChange={(e) => setRisk(e.target.value)}
                className="border rounded-lg p-3 w-full"
            >

                <option value="">Select Risk</option>

                <option>API Integration Delay</option>

                <option>Login Bug</option>

                <option>Client Approval</option>

                <option>Infrastructure</option>

            </select>

            <button
                onClick={generateSuggestion}
                className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
            >

                Generate AI Suggestion

            </button>

            {suggestion && (

                <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">

                    <h3 className="font-semibold mb-2">

                        AI Recommendation

                    </h3>

                    <p>

                        {suggestion}

                    </p>

                </div>

            )}

        </div>

    );

}