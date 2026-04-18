"use client";

import { useState } from "react";
import { ListTodo, Gift, Star, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { WeekSelector } from "./week-selector";
import { ChoreCard } from "./chore-card";
import { PrizeCard } from "./prize-card";
import { formatDateKey, type Chore, type Prize, type ChoreCompletion, type FamilyMember } from "@/lib/chore-store";

interface KidDashboardProps {
  currentKid: FamilyMember;
  chores: Chore[];
  prizes: Prize[];
  completions: ChoreCompletion[];
  onToggleChore: (choreId: string, date: string) => void;
  onRedeemPrize: (prizeId: string) => void;
}

type Tab = "chores" | "prizes";

export function KidDashboard({
  currentKid,
  chores,
  prizes,
  completions,
  onToggleChore,
  onRedeemPrize,
}: KidDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("chores");
  const [selectedDate, setSelectedDate] = useState(() => formatDateKey(new Date()));
  const [weekOffset, setWeekOffset] = useState(0);

  // Get chores assigned to this kid for the selected day
  const selectedDayOfWeek = new Date(selectedDate + "T12:00:00").getDay();
  const kidChores = chores.filter(
    c => c.assignedTo.includes(currentKid.id) && c.daysOfWeek.includes(selectedDayOfWeek)
  );

  // Get completions for selected date
  const dateCompletions = completions.filter(
    c => c.kidId === currentKid.id && c.date === selectedDate
  );

  const completedCount = kidChores.filter(
    c => dateCompletions.find(comp => comp.choreId === c.id)
  ).length;

  const tabs: { value: Tab; label: string; icon: typeof ListTodo }[] = [
    { value: "chores", label: "My Chores", icon: ListTodo },
    { value: "prizes", label: "Prize Store", icon: Gift },
  ];

  return (
    <div className="space-y-4">
      {/* Points display */}
      <div className="flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-amber-500/20 border border-emerald-500/30">
        <Sparkles className="w-5 h-5 text-amber-500" />
        <span className="text-2xl font-bold text-foreground">{currentKid.points}</span>
        <span className="text-muted-foreground">points</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-secondary rounded-xl">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all",
                activeTab === tab.value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Chores Tab */}
      {activeTab === "chores" && (
        <div className="space-y-4">
          {/* Week selector */}
          <div className="p-4 rounded-2xl bg-card border border-border">
            <WeekSelector
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              weekOffset={weekOffset}
              onWeekChange={setWeekOffset}
            />
          </div>

          {/* Progress */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">
              {new Date(selectedDate + "T12:00:00").toLocaleDateString("en-US", {
                weekday: "long",
              })}
              {"'s"} Chores
            </h2>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <span className="text-2xl font-bold text-emerald-500">{completedCount}</span>
                <span className="text-muted-foreground">/{kidChores.length}</span>
              </div>
              <Star className="w-5 h-5 text-emerald-500 fill-current" />
            </div>
          </div>

          {/* Chore list */}
          <div className="space-y-2">
            {kidChores.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No chores for today! Enjoy your free time! 🎉</p>
              </div>
            ) : (
              kidChores.map(chore => {
                const completion = dateCompletions.find(c => c.choreId === chore.id);
                return (
                  <ChoreCard
                    key={chore.id}
                    chore={chore}
                    completion={completion}
                    onToggle={() => onToggleChore(chore.id, selectedDate)}
                    isKidView
                  />
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Prizes Tab */}
      {activeTab === "prizes" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Prize Store</h2>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Star className="w-4 h-4 text-emerald-500 fill-current" />
              {currentKid.points} available
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {prizes.length === 0 ? (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <Gift className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No prizes available yet. Check back later!</p>
              </div>
            ) : (
              prizes.map(prize => (
                <PrizeCard
                  key={prize.id}
                  prize={prize}
                  userPoints={currentKid.points}
                  onRedeem={() => onRedeemPrize(prize.id)}
                  isKidView
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
