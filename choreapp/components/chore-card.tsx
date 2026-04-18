"use client";

import { Check, Star, DollarSign, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Chore, ChoreCompletion } from "@/lib/chore-store";

interface ChoreCardProps {
  chore: Chore;
  completion?: ChoreCompletion;
  onToggle: () => void;
  isKidView: boolean;
}

export function ChoreCard({ chore, completion, onToggle, isKidView }: ChoreCardProps) {
  const isPending = completion?.status === "pending";
  const isApproved = completion?.status === "approved";

  return (
    <button
      onClick={isKidView && !isPending ? onToggle : undefined}
      disabled={!isKidView || isPending}
      className={cn(
        "w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isApproved
          ? "bg-emerald-500/10 border-emerald-500/30"
          : isPending
          ? "bg-amber-500/10 border-amber-500/30"
          : "bg-card border-border hover:border-emerald-500/30",
        isKidView && !isPending && "cursor-pointer hover:scale-[1.01] active:scale-[0.99]",
        (!isKidView || isPending) && "cursor-default"
      )}
    >
      {/* Icon */}
      <div className={cn(
        "w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-colors",
        isApproved ? "bg-emerald-500/20" : isPending ? "bg-amber-500/20" : "bg-secondary"
      )}>
        {chore.icon}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className={cn(
          "font-semibold text-foreground transition-colors",
          isApproved && "line-through text-muted-foreground"
        )}>
          {chore.title}
        </h3>
        {chore.description && (
          <p className="text-sm text-muted-foreground truncate mt-0.5">
            {chore.description}
          </p>
        )}
        <div className="flex items-center gap-3 mt-1.5">
          {chore.rewardType === "points" ? (
            <span className="text-xs font-medium text-emerald-500 flex items-center gap-0.5">
              <Star className="w-3 h-3 fill-current" />
              {chore.rewardValue} pts
            </span>
          ) : (
            <span className="text-xs font-medium text-amber-500 flex items-center gap-0.5">
              <DollarSign className="w-3 h-3" />
              {chore.rewardValue.toFixed(2)}
            </span>
          )}
          {isPending && (
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Awaiting Approval
            </span>
          )}
        </div>
      </div>

      {/* Status indicator */}
      <div className={cn(
        "w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-all",
        isApproved
          ? "bg-emerald-500 border-emerald-500 text-white"
          : isPending
          ? "bg-amber-500 border-amber-500 text-white"
          : "border-border"
      )}>
        {isApproved && <Check className="w-4 h-4" strokeWidth={3} />}
        {isPending && <Clock className="w-4 h-4" />}
      </div>
    </button>
  );
}
