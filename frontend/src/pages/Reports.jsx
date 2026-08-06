import MainLayout from "../layouts/MainLayout";
import { useReports } from "../hooks/useReports";
import { generateWeeklyReport } from "../utils/reportGenerator";

export default function Reports() {

  const { data, isLoading } = useReports();

  if (isLoading) {

    return (

      <MainLayout>

        <div className="p-8">

          Loading Weekly Report...

        </div>

      </MainLayout>

    );

  }

  return (

    <MainLayout>

      <div className="space-y-6">

        <div className="flex justify-between items-center">

          <h1 className="text-3xl font-bold">

            📄 AI Weekly Report

          </h1>

          <button
            onClick={() => generateWeeklyReport(data)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Download PDF Report
          </button>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4">

            Executive Summary

          </h2>

          <p>

            {data.executive_summary}

          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl shadow p-6">

            <h3 className="text-green-600 font-bold">

              Completed

            </h3>

            <p className="text-3xl mt-2">

              {data.completed}

            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h3 className="text-yellow-600 font-bold">

              Planning

            </h3>

            <p className="text-3xl mt-2">

              {data.planning}

            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h3 className="text-blue-600 font-bold">

              In Progress

            </h3>

            <p className="text-3xl mt-2">

              {data.progress}

            </p>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <h3 className="text-red-600 font-bold">

              High Priority

            </h3>

            <p className="text-3xl mt-2">

              {data.high_priority}

            </p>

          </div>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4">

            Overall Project Health

          </h2>

          <p className="text-2xl font-bold text-blue-600">

            {data.health}

          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-semibold mb-4">

            AI Recommendations

          </h2>

          <ul className="list-disc ml-6 space-y-2">

            {data.recommendations.map((item, index) => (

              <li key={index}>

                {item}

              </li>

            ))}

          </ul>

        </div>

      </div>

    </MainLayout>

  );

}