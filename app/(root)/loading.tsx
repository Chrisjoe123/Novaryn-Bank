import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50/50">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="h-10 w-10 animate-spin text-bankGradient" />
        <p className="text-sm font-medium text-gray-500">Loading your finances...</p>
      </div>
    </div>
  );
}
