import { MotionShell } from "@/components/MotionShell";
import { GroupHomeClient } from "@/components/GroupHomeClient";

export default function HomePage() {
  return (
    <MotionShell transparentHeader>
      <GroupHomeClient />
    </MotionShell>
  );
}
