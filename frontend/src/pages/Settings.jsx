import { useState } from "react";
import MainLayout from "../layouts/MainLayout";

export default function Settings() {

  const [name, setName] = useState("Manvitha");
  const [email, setEmail] = useState("manvitha@gmail.com");

  const saveSettings = () => {
    alert("Settings saved successfully.");
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <MainLayout>

      <div className="space-y-6">

        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <div className="bg-white rounded-xl shadow p-6">

          <div className="space-y-4">

            <div>

              <label className="font-medium">
                Name
              </label>

              <input
                className="w-full border rounded-lg p-3 mt-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

            </div>

            <div>

              <label className="font-medium">
                Email
              </label>

              <input
                className="w-full border rounded-lg p-3 mt-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

            <div className="flex gap-4">

              <button
                onClick={saveSettings}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
              >
                Save Settings
              </button>

              <button
                onClick={logout}
                className="bg-red-600 text-white px-5 py-2 rounded-lg"
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      </div>

    </MainLayout>
  );
}