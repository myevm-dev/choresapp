"use client";

import { useState } from "react";
import { Plus, X, Star, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { DAYS_OF_WEEK, type Chore, type FamilyMember, type RewardType } from "@/lib/chore-store";

interface ChoreFormProps {
  kids: FamilyMember[];
  onAdd: (chore: Omit<Chore, "id">) => void;
  onClose: () => void;
}

const CHORE_ICONS = ["🛏️", "🪥", "🍽️", "🐕", "🗑️", "🧹", "📚", "🌱", "🚿", "👕", "🍳", "🧺"];

export function ChoreForm({ kids, onAdd, onClose }: ChoreFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rewardType, setRewardType] = useState<RewardType>("points");
  const [rewardValue, setRewardValue] = useState<string>("10");
  const [selectedKids, setSelectedKids] = useState<string[]>(kids.map(k => k.id));
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [selectedIcon, setSelectedIcon] = useState("🧹");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim() || undefined,
      rewardType,
      rewardValue: parseFloat(rewardValue) || 0,
      assignedTo: selectedKids,
      daysOfWeek: selectedDays,
      icon: selectedIcon,
    });

    onClose();
  };

  const toggleKid = (kidId: string) => {
    setSelectedKids(prev =>
      prev.includes(kidId) ? prev.filter(id => id !== kidId) : [...prev, kidId]
    );
  };

  const toggleDay = (day: number) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="w-full max-w-md bg-card rounded-2xl border border-border shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-border sticky top-0 bg-card">
          <h2 className="text-lg font-bold text-foreground">Add New Chore</h2>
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
              {CHORE_ICONS.map(icon => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedIcon(icon)}
                  className={cn(
                    "w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-all",
                    selectedIcon === icon
                      ? "bg-emerald-500/20 ring-2 ring-emerald-500"
                      : "bg-secondary hover:bg-muted"
                  )}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Chore Name
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Make your bed"
              className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
              placeholder="e.g., Straighten sheets and pillows"
              className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Reward Type Toggle */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Reward Type
            </label>
            <div className="flex gap-2 p-1 bg-secondary rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setRewardType("points");
                  setRewardValue("10");
                }}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all",
                  rewardType === "points"
                    ? "bg-emerald-500 text-white"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Star className="w-4 h-4" />
                Points
              </button>
              <button
                type="button"
                onClick={() => {
                  setRewardType("cash");
                  setRewardValue("1.00");
                }}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all",
                  rewardType === "cash"
                    ? "bg-amber-500 text-white"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <DollarSign className="w-4 h-4" />
                Cash
              </button>
            </div>
          </div>

          {/* Reward Value */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              {rewardType === "points" ? "Points Amount" : "Cash Amount ($)"}
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {rewardType === "points" ? (
                  <Star className="w-4 h-4 text-emerald-500" />
                ) : (
                  <DollarSign className="w-4 h-4 text-amber-500" />
                )}
              </div>
              <input
                type="number"
                value={rewardValue}
                onChange={(e) => setRewardValue(e.target.value)}
                step={rewardType === "cash" ? "0.25" : "1"}
                min={rewardType === "cash" ? "0.25" : "1"}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Assigned Kids */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Assign To
            </label>
            <div className="flex flex-wrap gap-2">
              {kids.map(kid => (
                <button
                  key={kid.id}
                  type="button"
                  onClick={() => toggleKid(kid.id)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-sm font-medium",
                    selectedKids.includes(kid.id)
                      ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/50"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{kid.avatar}</span>
                  <span>{kid.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Days of Week */}
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Days
            </label>
            <div className="flex gap-1">
              {DAYS_OF_WEEK.map(day => (
                <button
                  key={day.value}
                  type="button"
                  onClick={() => toggleDay(day.value)}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-xs font-semibold transition-all",
                    selectedDays.includes(day.value)
                      ? "bg-emerald-500 text-white"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {day.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!title.trim() || selectedKids.length === 0 || selectedDays.length === 0}
            className={cn(
              "w-full py-3 px-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2",
              "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-[0.98]",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <Plus className="w-5 h-5" />
            Add Chore
          </button>
        </form>
      </div>
    </div>
  );
}
