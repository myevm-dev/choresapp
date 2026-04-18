"use client";

import { Star, Gift } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Prize } from "@/lib/chore-store";

interface PrizeCardProps {
  prize: Prize;
  userPoints: number;
  onRedeem: () => void;
  isKidView: boolean;
}

export function PrizeCard({ prize, userPoints, onRedeem, isKidView }: PrizeCardProps) {
  const canAfford = userPoints >= prize.pointsCost;

  return (
    <div className={cn(
      "flex flex-col p-4 rounded-2xl border bg-card transition-all",
      canAfford ? "border-emerald-500/30" : "border-border opacity-70"
    )}>
      {/* Prize icon */}
      <div className="w-16 h-16 mx-auto rounded-2xl bg-secondary flex items-center justify-center text-3xl mb-3">
        {prize.image}
      </div>

      {/* Name */}
      <h3 className="font-semibold text-foreground text-center text-balance">
        {prize.name}
      </h3>
      
      {prize.description && (
        <p className="text-xs text-muted-foreground text-center mt-1 line-clamp-2">
          {prize.description}
        </p>
      )}

      {/* Cost */}
      <div className="flex items-center justify-center gap-1 mt-3 mb-4">
        <Star className="w-4 h-4 text-amber-500 fill-current" />
        <span className="text-lg font-bold text-foreground">{prize.pointsCost}</span>
        <span className="text-sm text-muted-foreground">pts</span>
      </div>

      {/* Redeem button */}
      {isKidView && (
        <button
          onClick={onRedeem}
          disabled={!canAfford}
          className={cn(
            "w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-all",
            "flex items-center justify-center gap-2",
            canAfford
              ? "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-[0.98]"
              : "bg-secondary text-muted-foreground cursor-not-allowed"
          )}
        >
          <Gift className="w-4 h-4" />
          {canAfford ? "Redeem" : `Need ${prize.pointsCost - userPoints} more`}
        </button>
      )}
    </div>
  );
}
