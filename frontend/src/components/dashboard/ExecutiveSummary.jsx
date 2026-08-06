import { Sparkles } from "lucide-react";
import { useDashboard } from "../../hooks/useDashboard";

export default function ExecutiveSummary() {

  const { data } = useDashboard();

  return (

    <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow p-6">

      <div className="flex items-center gap-2 mb-4">

        <Sparkles size={28} />

        <h2 className="text-2xl font-bold">

          AI Executive Summary

        </h2>

      </div>

      <p className="leading-7 text-lg">

        {data?.executive_summary}

      </p>

    </div>

  );

}