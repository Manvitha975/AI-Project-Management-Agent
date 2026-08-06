import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import AISuggestions from "../components/raid/AISuggestions";
import api from "../services/api";

export default function Raid() {

  const [raidItems, setRaidItems] = useState([]);

  useEffect(() => {
    loadRaid();
  }, []);

  async function loadRaid() {

    try {

      const response = await api.get("/raid/");

      setRaidItems(response.data);

    } catch (error) {

      console.error(error);

    }

  }

  async function escalateRisk(id) {

    try {

      await api.post(`/raid/escalate/${id}`);

      loadRaid();

    } catch (error) {

      console.error(error);

      alert("Unable to escalate risk.");

    }

  }

  return (

    <MainLayout>

      <div className="space-y-6">

        <div className="flex justify-between items-center">

          <div>

            <h1 className="text-3xl font-bold">

              RAID Management

            </h1>

            <p className="text-slate-500">

              Risks • Assumptions • Issues • Dependencies

            </p>

          </div>

          <button
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Item
          </button>

        </div>

        {/* RAID Table */}

        <div className="bg-white rounded-xl shadow overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">Type</th>

                <th className="p-4 text-left">Title</th>

                <th className="p-4 text-left">Owner</th>

                <th className="p-4 text-left">Status</th>

                <th className="p-4 text-left">Priority</th>

                <th className="p-4 text-left">Risk Score</th>

                <th className="p-4 text-left">Action</th>

              </tr>

            </thead>

            <tbody>

              {raidItems.map((item) => (

                <tr
                  key={item.id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="p-4">

                    {item.type}

                  </td>

                  <td className="p-4 font-medium">

                    {item.title}

                  </td>

                  <td className="p-4">

                    {item.owner}

                  </td>

                  <td className="p-4">

                    {item.status}

                  </td>

                  <td className="p-4">

                    <span
                      className={`font-semibold ${
                        item.priority === "High"
                          ? "text-red-600"
                          : item.priority === "Medium"
                          ? "text-yellow-600"
                          : "text-green-600"
                      }`}
                    >

                      {item.priority}

                    </span>

                  </td>

                  <td className="p-4">

                    {item.score}/10

                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => escalateRisk(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >

                      Escalate

                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* AI Suggestions */}

        <AISuggestions />

      </div>

    </MainLayout>

  );

}