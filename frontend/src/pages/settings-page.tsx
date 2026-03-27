import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SettingsPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="mb-4 text-lg font-semibold">Company Info</h2>
        <div className="space-y-3">
          <Input placeholder="Company name" defaultValue="ShortlistIQ Inc." />
          <Input placeholder="Hiring domain" defaultValue="shortlistiq.ai" />
          <Button>Save</Button>
        </div>
      </Card>

      <Card>
        <h2 className="mb-4 text-lg font-semibold">Integrations</h2>
        <div className="space-y-3">
          <Input placeholder="SMTP host" defaultValue="smtp.gmail.com" />
          <Input placeholder="OpenAI API key" type="password" defaultValue="sk-demo-..." />
          <Button>Update Integrations</Button>
        </div>
      </Card>
    </div>
  );
}
