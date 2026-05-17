import {
  useEffect,
  useState,
} from "react";
import API from "../services/api";
import type { Lead } from "../types/lead";

function Dashboard() {
  const [leads, setLeads] =
    useState<Lead[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [leadStatus, setLeadStatus] =
    useState("New");

  const [source, setSource] =
    useState("Website");

  const token =
    localStorage.getItem(
      "token"
    );

  const fetchLeads =
    async () => {
      try {
        const response =
          await API.get(
            "/leads",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

        setLeads(
          response.data.data
        );
      } catch (error) {
        console.log(
          error
        );
      } finally {
        setLoading(
          false
        );
      }
    };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleCreateLead =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault();

      try {
        await API.post(
          "/leads",
          {
            name,
            email,
            status:
              leadStatus,
            source,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setName("");
        setEmail("");
        setLeadStatus(
          "New"
        );
        setSource(
          "Website"
        );

        fetchLeads();

        alert(
          "Data Added"
        );
      } catch {
        alert(
          "Failed to add"
        );
      }
    };

  const handleStatusUpdate =
    async (
      id: string,
      status: string
    ) => {
      try {
        await API.put(
          `/leads/${id}`,
          { status },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        fetchLeads();
      } catch {
        alert(
          "Update failed"
        );
      }
    };

  const handleDeleteLead =
    async (
      id: string
    ) => {
      try {
        await API.delete(
          `/leads/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        fetchLeads();
      } catch {
        alert(
          "Delete failed"
        );
      }
    };

  const handleLogout =
    () => {
      localStorage.removeItem(
        "token"
      );

      window.location.reload();
    };

  // Dynamic Productivity Metrics
  const totalItems =
    leads.length;

  const qualifiedCount =
    leads.filter(
      (lead) =>
        lead.status ===
        "Qualified"
    ).length;

  const contactedCount =
    leads.filter(
      (lead) =>
        lead.status ===
        "Contacted"
    ).length;

  const leadTime =
    `${(
      totalItems * 0.6 +
      1.5
    ).toFixed(1)} Days`;

  const cycleTime =
    `${(
      qualifiedCount *
        1.2 +
      2
    ).toFixed(1)} Days`;

  const bugRate =
    `${Math.min(
      contactedCount *
        2,
      12
    )}%`;

  const deploymentFrequency =
    `${Math.max(
      qualifiedCount,
      1
    )}/month`;

  const prThroughput =
    `${Math.max(
      totalItems * 4,
      5
    )} PRs`;

  const insight =
    qualifiedCount > 2
      ? "Work is moving efficiently with strong throughput."
      : "Cycle time may be slowing because work is waiting for reviews.";

  const recommendation =
    contactedCount > 2
      ? "Focus on reducing review delays and split work into smaller PRs."
      : "Keep PRs small and request reviews earlier.";

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Developer Productivity Dashboard
          </h1>

          <p className="text-slate-500">
            Individual Contributor View
          </p>
        </div>

        <button
          onClick={
            handleLogout
          }
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
        >
          Logout
        </button>
      </div>

      {/* Metrics */}
      <div className="grid md:grid-cols-5 gap-4 mb-8">
        <MetricCard
          title="Lead Time"
          value={leadTime}
        />

        <MetricCard
          title="Cycle Time"
          value={cycleTime}
        />

        <MetricCard
          title="Bug Rate"
          value={bugRate}
        />

        <MetricCard
          title="Deployment Frequency"
          value={
            deploymentFrequency
          }
        />

        <MetricCard
          title="PR Throughput"
          value={
            prThroughput
          }
        />
      </div>

      {/* Insights */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-5">
          Productivity Insights
        </h2>

        <div className="space-y-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <h3 className="font-bold text-blue-700">
              📈 Observation
            </h3>

            <p className="mt-2 text-slate-700">
              {insight}
            </p>
          </div>
<div className="bg-yellow-50 rounded-xl p-4">
  <h3 className="font-bold text-yellow-700">
    🤔 Likely Cause
  </h3>

  <p className="mt-2 text-slate-700">
    Review cycles may be delaying
    delivery and reducing
    throughput.
  </p>
</div>

<div className="bg-green-50 rounded-xl p-4">
  <h3 className="font-bold text-green-700">
    ✅ Recommended Action
  </h3>

  <p className="mt-2 text-slate-700">
    {recommendation}
  </p>
</div>
        </div>
      </div>

      {/* Add Data */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">
  Developer Workflow Data
</h2>

        <form
          onSubmit={
            handleCreateLead
          }
          className="grid md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            className="border rounded-xl px-4 py-3"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="border rounded-xl px-4 py-3"
          />

          <select
            value={leadStatus}
            onChange={(e) =>
              setLeadStatus(
                e.target.value
              )
            }
            className="border rounded-xl px-4 py-3"
          >
            <option>
              New
            </option>
            <option>
              Contacted
            </option>
            <option>
              Qualified
            </option>
          </select>

          <button className="bg-slate-900 hover:bg-slate-700 text-white rounded-xl">
            Add
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="font-bold text-xl mb-4">
  Workflow Activity
</h2>

        {loading ? (
          <p>
            Loading...
          </p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-3">
                  Name
                </th>
                <th>
                  Email
                </th>
                <th>
                  Status
                </th>
                <th>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {leads.map(
                (lead) => (
                  <tr
                    key={
                      lead._id
                    }
                    className="border-b"
                  >
                    <td className="py-4">
                      {
                        lead.name
                      }
                    </td>

                    <td>
                      {
                        lead.email
                      }
                    </td>

                    <td>
                      <select
                        value={
                          lead.status
                        }
                        onChange={(
                          e
                        ) =>
                          handleStatusUpdate(
                            lead._id,
                            e.target
                              .value
                          )
                        }
                        className="border rounded-lg px-2 py-1"
                      >
                        <option>
                          New
                        </option>
                        <option>
                          Contacted
                        </option>
                        <option>
                          Qualified
                        </option>
                      </select>
                    </td>

                    <td>
                      <button
                        onClick={() =>
                          handleDeleteLead(
                            lead._id
                          )
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function MetricCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition p-5">
      <h2 className="text-slate-500 text-sm">
        {title}
      </h2>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>
    </div>
  );
}

export default Dashboard;