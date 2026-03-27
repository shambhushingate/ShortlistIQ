import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function PostJobPage() {
  return (
    <Card>
      <h2 className="mb-3 text-lg font-semibold">Post Job</h2>
      <div className="grid gap-3">
        <Input placeholder="Title" />
        <Textarea placeholder="Description" />
        <Input placeholder="Skills (comma separated)" />
        <Input placeholder="Experience" />
        <Button variant="outline">Generate AI JD Suggestion</Button>
        <Button>Publish Job</Button>
      </div>
    </Card>
  );
}
