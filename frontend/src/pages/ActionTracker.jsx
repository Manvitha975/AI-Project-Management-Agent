import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import {
  getActionItems,
  createActionItem,
} from "../services/actionService";

export default function ActionTracker() {

  const [actions, setActions] = useState([]);

  const [form, setForm] = useState({
    title: "",
    owner: "",
    due_date: "",
    status: "Pending",
  });

  useEffect(() => {
    loadActions();
  }, []);

  async function loadActions() {
    const data = await getActionItems();
    setActions(data);
  }

  async function handleSubmit(e) {

    e.preventDefault();

    await createActionItem(form);

    setForm({
      title: "",
      owner: "",
      due_date: "",
      status: "Pending",
    });

    loadActions();
  }

  return (

    <MainLayout>

      <div className="space-y-6">

        <h1 className="text-3xl font-bold">

          Action Item Tracker

        </h1>

        <div className="bg-white rounded-xl shadow p-6">

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-4 gap-4"
          >

            <input
              placeholder="Action"
              className="border rounded-lg p-3"
              value={form.title}
              onChange={(e) =>
                setForm({
                  ...form,
                  title: e.target.value,
                })
              }
            />

            <input
              placeholder="Owner"
              className="border rounded-lg p-3"
              value={form.owner}
              onChange={(e) =>
                setForm({
                  ...form,
                  owner: e.target.value,
                })
              }
            />

            <input
              type="date"
              className="border rounded-lg p-3"
              value={form.due_date}
              onChange={(e) =>
                setForm({
                  ...form,
                  due_date: e.target.value,
                })
              }
            />

            <button
              className="bg-blue-600 text-white rounded-lg"
            >
              Add Action
            </button>

          </form>

        </div>

        <div className="bg-white rounded-xl shadow">

          <table className="w-full">

            <thead className="bg-slate-100">

              <tr>

                <th className="p-4 text-left">Action</th>
                <th className="p-4 text-left">Owner</th>
                <th className="p-4 text-left">Due Date</th>
                <th className="p-4 text-left">Status</th>

              </tr>

            </thead>

            <tbody>

              {actions.map((item) => (

                <tr
                  key={item.id}
                  className="border-t"
                >

                  <td className="p-4">

                    {item.title}

                  </td>

                  <td className="p-4">

                    {item.owner}

                  </td>

                  <td className="p-4">

                    {item.due_date}

                  </td>

                  <td className="p-4">

                    {item.status}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </MainLayout>

  );
}