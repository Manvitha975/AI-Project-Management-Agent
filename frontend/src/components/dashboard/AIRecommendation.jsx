import { useDashboard } from "../../hooks/useDashboard";

export default function AIRecommendation() {

  const { data } = useDashboard();

  return (

    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white p-6">

      <h2 className="text-xl font-bold mb-3">

        🤖 AI Recommendation

      </h2>

      <p>

        {data?.recommendation || "Loading recommendation..."}

      </p>

    </div>

  );

}