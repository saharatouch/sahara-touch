"use client";

import { useState, useTransition } from "react";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { toggleUserBlockedStatus } from "@/actions/admin-users";

export default function ToggleBlockUserButton({
  userId,
  isBlocked,
}: {
  userId: string;
  isBlocked: boolean;
}) {
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState<string | null>(null);

  const nextState = !isBlocked;

  const handleToggle = () => {
    setFeedback(null);
    startTransition(async () => {
      const res = await toggleUserBlockedStatus(userId, nextState);
      if (res?.error) {
        setFeedback(res.error);
      } else {
        setFeedback(nextState ? "Account blocked" : "Account unblocked");
      }
    });
  };

  return (
    <div className="flex flex-col items-start sm:items-end gap-1.5">
      <button
        type="button"
        disabled={isPending}
        onClick={handleToggle}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition disabled:opacity-60 ${
          isBlocked
            ? "bg-emerald-50 hover:bg-emerald-100 border-emerald-200 text-emerald-800"
            : "bg-red-50 hover:bg-red-100 border-red-200 text-red-700"
        }`}
      >
        {isBlocked ? (
          <>
            <ShieldCheck size={14} />
            <span>{isPending ? "Updating..." : "Unblock"}</span>
          </>
        ) : (
          <>
            <ShieldAlert size={14} />
            <span>{isPending ? "Updating..." : "Block"}</span>
          </>
        )}
      </button>

      {feedback && (
        <span className="text-[11px] font-medium text-stone-600">
          {feedback}
        </span>
      )}
    </div>
  );
}