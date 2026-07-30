import { Bot } from "lucide-react";

export default function MeetingSummary() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border p-6">
      <div className="flex items-center gap-3 mb-4">

        <Bot className="text-blue-500" />

        <h2 className="font-semibold">
          AI Meeting Summary
        </h2>

      </div>

      <p className="text-gray-600 text-sm leading-7">

Today's sprint meeting discussed API integration.

• Backend authentication completed

• Frontend dashboard in progress

• Two blockers identified

• Database migration scheduled tomorrow

      </p>
    </div>
  );
}