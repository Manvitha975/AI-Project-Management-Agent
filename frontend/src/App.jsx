import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import MeetingIntelligence from "./pages/MeetingIntelligence";

function Placeholder({ title }) {
  return (
    <div className="p-10 text-3xl font-bold">
      {title} (Coming Soon)
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/meeting" element={<MeetingIntelligence />} />
        <Route
          path="/sprint"
          element={<Placeholder title="Sprint" />}
        />
        <Route
          path="/raid"
          element={<Placeholder title="RAID Log" />}
        />
        <Route
          path="/reports"
          element={<Placeholder title="Reports" />}
        />
        <Route
          path="/settings"
          element={<Placeholder title="Settings" />}
        />
      </Routes>
    </BrowserRouter>
  );
}