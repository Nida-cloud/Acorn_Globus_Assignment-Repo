import { useState } from "react";
import { addCourt, addPricingRule } from "../services/adminService";

export default function AdminDashboard() {
  const [courtName, setCourtName] = useState("");
  const [ruleName, setRuleName] = useState("");
  const [multiplier, setMultiplier] = useState(1.5);

  const saveCourt = () => {
    addCourt({ name: courtName, type: "indoor" });
    alert("Court Added!");
  };

  const saveRule = () => {
    addPricingRule({
      name: ruleName,
      start: 18,
      end: 21,
      multiplier
    });
    alert("Rule Added!");
  };

  return (
    <div className="p-6">
      <h2 className="font-bold text-xl mb-4">Admin Dashboard</h2>

      <div className="mb-6">
        <h3 className="font-bold mb-2">Add Court</h3>
        <input
          className="border p-2"
          placeholder="Court Name"
          onChange={(e) => setCourtName(e.target.value)}
        />
        <button className="ml-2 bg-green-600 text-white px-4 py-2 rounded" onClick={saveCourt}>
          Add
        </button>
      </div>

      <div>
        <h3 className="font-bold mb-2">Add Pricing Rule</h3>
        <input
          className="border p-2"
          placeholder="Rule Name"
          onChange={(e) => setRuleName(e.target.value)}
        />
        <input
          type="number"
          className="border p-2 ml-2"
          placeholder="Multiplier"
          onChange={(e) => setMultiplier(e.target.value)}
        />
        <button className="ml-2 bg-blue-600 text-white px-4 py-2 rounded" onClick={saveRule}>
          Add
        </button>
      </div>
    </div>
  );
}
