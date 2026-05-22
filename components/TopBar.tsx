import { HoraStatus } from "@/components/HoraStatus";

export function TopBar() {
  return (
    <div className="shrink-0 border-b border-neutral-200 bg-white py-2.5">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-4">
        <HoraStatus />
      </div>
    </div>
  );
}
