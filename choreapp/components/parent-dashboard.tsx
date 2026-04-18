"use client";

import { useState } from "react";
import { Plus, Trash2, Users, Gift, ListTodo, Star, TrendingUp, Clock, Check, X, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";
import { ChoreForm } from "./chore-form";
import { PrizeForm } from "./prize-form";
import { DAYS_OF_WEEK, type Chore, type Prize, type FamilyMember, type ChoreCompletion } from "@/lib/chore-store";

interface ParentDashboardProps {
  kids: FamilyMember[];
  chores: Chore[];
  prizes: Prize[];
  completions: ChoreCompletion[];
  onAddChore: (chore: Omit<Chore, "id">) => void;
  onDeleteChore: (id: string) => void;
  onAddPrize: (prize: Omit<Prize, "id">) => void;
  onDeletePrize: (id: string) => void;
  onUpdateKidPoints: (kidId: string, points: number) => void;
  onApproveChore: (completionId: string) => void;
  onRejectChore: (completionId: string) => void;
}

type Tab = "approvals" | "chores" | "prizes" | "kids";

export function ParentDashboard({
  kids,
  chores,
  prizes,
  completions,
  onAddChore,
  onDeleteChore,
  onAddPrize,
  onDeletePrize,
  onUpdateKidPoints,
  onApproveChore,
  onRejectChore,
}: ParentDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("approvals");
  const [showChoreForm, setShowChoreForm] = useState(false);
  const [showPrizeForm, setShowPrizeForm] = useState(false);

  // Get pending completions
  const pendingCompletions = completions.filter(c => c.status === "pending");

  const tabs: { value: Tab; label: string; icon: typeof ListTodo; badge?: number }[] = [
    { value: "approvals", label: "Approvals", icon: Clock, badge: pendingCompletions.length },
    { value: "chores", label: "Chores", icon: ListTodo },
    { value: "prizes", label: "Prizes", icon: Gift },
    { value: "kids", label: "Kids", icon: Users },
  ];

  // Get completion stats for each kid
  const getKidStats = (kidId: string) => {
    const kidCompletions = completions.filter(c => c.kidId === kidId && c.status === "approved");
    const today = new Date();
    const thisWeekCompletions = kidCompletions.filter(c => {
      const completionDate = new Date(c.date);
      const diffTime = today.getTime() - completionDate.getTime();
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      return diffDays <= 7;
    });
    return {
      total: kidCompletions.length,
      thisWeek: thisWeekCompletions.length,
    };
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2 p-1 bg-secondary rounded-xl">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-semibold text-sm transition-all relative",
                activeTab === tab.value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              {tab.badge !== undefined && tab.badge > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center">
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Approvals Tab */}
      {activeTab === "approvals" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Pending Approvals</h2>
            <span className="text-sm text-muted-foreground">
              {pendingCompletions.length} waiting
            </span>
          </div>

          <div className="space-y-2">
            {pendingCompletions.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Check className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No pending approvals. All caught up!</p>
              </div>
            ) : (
              pendingCompletions.map(completion => {
                const chore = chores.find(c => c.id === completion.choreId);
                const kid = kids.find(k => k.id === completion.kidId);
                if (!chore || !kid) return null;

                return (
                  <div
                    key={completion.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-amber-500/30"
                  >
                    <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center text-xl shrink-0">
                      {chore.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{kid.avatar}</span>
                        <h3 className="font-semibold text-foreground">{kid.name}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{chore.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {chore.rewardType === "points" ? (
                          <span className="text-xs text-emerald-500 font-medium flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-current" />
                            {chore.rewardValue} pts
                          </span>
                        ) : (
                          <span className="text-xs text-amber-500 font-medium flex items-center gap-0.5">
                            <DollarSign className="w-3 h-3" />
                            ${chore.rewardValue.toFixed(2)}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {new Date(completion.date + "T12:00:00").toLocaleDateString("en-US", {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onRejectChore(completion.id)}
                        className="w-10 h-10 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive flex items-center justify-center transition-colors"
                        aria-label="Reject"
                      >
                        <X className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => onApproveChore(completion.id)}
                        className="w-10 h-10 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
                        aria-label="Approve"
                      >
                        <Check className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Chores Tab */}
      {activeTab === "chores" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Manage Chores</h2>
            <button
              onClick={() => setShowChoreForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-white font-semibold text-sm hover:bg-emerald-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Chore</span>
            </button>
          </div>

          <div className="space-y-2">
            {chores.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ListTodo className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No chores yet. Add your first chore!</p>
              </div>
            ) : (
              chores.map(chore => {
                const assignedKids = kids.filter(k => chore.assignedTo.includes(k.id));
                const daysText = chore.daysOfWeek
                  .sort((a, b) => a - b)
                  .map(d => DAYS_OF_WEEK[d].label)
                  .join(", ");

                return (
                  <div
                    key={chore.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border"
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-xl shrink-0">
                      {chore.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">{chore.title}</h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        {chore.rewardType === "points" ? (
                          <span className="text-xs text-emerald-500 font-medium flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-current" />
                            {chore.rewardValue} pts
                          </span>
                        ) : (
                          <span className="text-xs text-amber-500 font-medium flex items-center gap-0.5">
                            <DollarSign className="w-3 h-3" />
                            ${chore.rewardValue.toFixed(2)}
                          </span>
                        )}
                        <span className="text-xs text-muted-foreground">
                          {daysText}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          •
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {assignedKids.map(k => k.avatar).join(" ")}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onDeleteChore(chore.id)}
                      className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                      aria-label="Delete chore"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Prizes Tab */}
      {activeTab === "prizes" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-foreground">Manage Prizes</h2>
            <button
              onClick={() => setShowPrizeForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white font-semibold text-sm hover:bg-amber-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Prize</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {prizes.length === 0 ? (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <Gift className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No prizes yet. Add rewards for your kids!</p>
              </div>
            ) : (
              prizes.map(prize => (
                <div
                  key={prize.id}
                  className="flex flex-col p-4 rounded-xl bg-card border border-border"
                >
                  <div className="w-12 h-12 mx-auto rounded-xl bg-secondary flex items-center justify-center text-2xl mb-2">
                    {prize.image}
                  </div>
                  <h3 className="font-semibold text-foreground text-center text-sm">
                    {prize.name}
                  </h3>
                  <p className="text-xs text-amber-500 text-center mt-1 font-medium">
                    {prize.pointsCost} pts
                  </p>
                  <button
                    onClick={() => onDeletePrize(prize.id)}
                    className="mt-3 text-xs text-muted-foreground hover:text-destructive transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Kids Tab */}
      {activeTab === "kids" && (
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">Kids Overview</h2>

          <div className="space-y-3">
            {kids.map(kid => {
              const stats = getKidStats(kid.id);
              return (
                <div
                  key={kid.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border"
                >
                  <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl shrink-0">
                    {kid.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{kid.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-emerald-500 font-medium flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {kid.points} pts
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        {stats.thisWeek} this week
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateKidPoints(kid.id, kid.points - 10)}
                      className="w-8 h-8 rounded-lg bg-secondary hover:bg-muted text-foreground font-bold transition-colors"
                    >
                      -
                    </button>
                    <button
                      onClick={() => onUpdateKidPoints(kid.id, kid.points + 10)}
                      className="w-8 h-8 rounded-lg bg-secondary hover:bg-muted text-foreground font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Modals */}
      {showChoreForm && (
        <ChoreForm
          kids={kids}
          onAdd={onAddChore}
          onClose={() => setShowChoreForm(false)}
        />
      )}

      {showPrizeForm && (
        <PrizeForm
          onAdd={onAddPrize}
          onClose={() => setShowPrizeForm(false)}
        />
      )}
    </div>
  );
}
