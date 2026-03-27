import { Card } from "@/components/ui/card";
import { applications } from "@/services/mockData";

export function ApplicationsPage() {
  return (
    <Card>
      <h2 className="mb-4 text-lg font-semibold">Application Tracker</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-slate-500"><tr><th className="py-2">Application</th><th>Stage</th><th>Updated</th></tr></thead>
          <tbody>
            {applications.map((a) => (
              <tr key={a.id} className="border-t border-slate-200">
                <td className="py-3">{a.id}</td>
                <td>{a.stage}</td>
                <td>{a.updatedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
