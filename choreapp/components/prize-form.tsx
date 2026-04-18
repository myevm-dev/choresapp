"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Prize } from "@/lib/chore-store";

interface PrizeFormProps {
  onAdd: (prize: Omit<Prize, "id">) => void;
  onClose: () => void;
}

const PRIZE_ICONS = ["📱", "🍕", "🎬", "🍦", "🎮", "🌙", "🎁", "🎨", "⚽", "🎪", "🎭", "🎲"];

export function PrizeForm({ onAdd, onClose }: PrizeFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [pointsCost, setPointsCost] = useState(50);
  const [selectedIcon, setSelectedIcon] = useState("🎁");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      name: name.trim(),
      description: description.trim() || undefined,
      pointsCost,
      image: selectedIcon,
      quantity: -1,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="w-full max-w-md bg-card rounded-2xl border border-border shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-bold text-foreground">Add New Prize</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Icon selector */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Icon</label>
            <div className="flex flex-wrap gap-2">
              {PRIZE_ICONS.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedIcon(icon)}
                  className={cn(
                    "w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all",
                    selectedIcon === icon
                      ? "bg-amber-500/20 ring-2 ring-amber-500"
                      : "bg-secondary hover:bg-muted"
                  )}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Prize Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Extra Screen Time"
              className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Description (optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., 30 minutes of extra screen time"
              className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Points Cost */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Points Cost
            </label>
            <input
              type="number"
              value={pointsCost}
              onChange={(e) => setPointsCost(parseInt(e.target.value) || 0)}
              min={1}
              className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!name.trim()}
            className={cn(
              "w-full py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2",
              "bg-amber-500 text-white hover:bg-amber-600 active:scale-[0.98]",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <Plus className="w-5 h-5" />
            Add Prize
          </button>
        </form>
      </div>
    </div>
  );
}
