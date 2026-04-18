"use client";

import { useState, useCallback } from "react";
import { ClipboardCheck, Shield } from "lucide-react";
import { ThemeProvider } from "@/lib/theme-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserSwitcher } from "@/components/user-switcher";
import { ParentDashboard } from "@/components/parent-dashboard";
import { KidDashboard } from "@/components/kid-dashboard";
import {
  DEFAULT_FAMILY,
  DEFAULT_CHORES,
  DEFAULT_PRIZES,
  type FamilyMember,
  type Chore,
  type Prize,
  type ChoreCompletion,
  type Redemption,
} from "@/lib/chore-store";

function AppContent() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(DEFAULT_FAMILY);
  const [currentUser, setCurrentUser] = useState<FamilyMember>(DEFAULT_FAMILY[2]); // Start as Emma (kid)
  const [chores, setChores] = useState<Chore[]>(DEFAULT_CHORES);
  const [prizes, setPrizes] = useState<Prize[]>(DEFAULT_PRIZES);
  const [completions, setCompletions] = useState<ChoreCompletion[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);

  const isParent = currentUser.role === "parent";
  const kids = familyMembers.filter(m => m.role === "kid");

  // Chore handlers
  const handleAddChore = useCallback((chore: Omit<Chore, "id">) => {
    const newChore: Chore = {
      ...chore,
      id: `chore-${Date.now()}`,
    };
    setChores(prev => [...prev, newChore]);
  }, []);

  const handleDeleteChore = useCallback((id: string) => {
    setChores(prev => prev.filter(c => c.id !== id));
    setCompletions(prev => prev.filter(c => c.choreId !== id));
  }, []);

  // Kid marks chore as complete - goes to pending status
  const handleToggleChore = useCallback((choreId: string, date: string) => {
    setCompletions(prev => {
      const existing = prev.find(
        c => c.choreId === choreId && c.kidId === currentUser.id && c.date === date
      );

      if (existing) {
        // Can only uncheck if still pending (not yet approved)
        if (existing.status === "pending") {
          return prev.filter(c => c.id !== existing.id);
        }
        return prev;
      } else {
        // Mark as pending - awaiting parent approval
        return [
          ...prev,
          {
            id: `completion-${Date.now()}`,
            choreId,
            kidId: currentUser.id,
            date,
            completedAt: new Date().toISOString(),
            status: "pending" as const,
          },
        ];
      }
    });
  }, [currentUser.id]);

  // Parent approves a pending chore - awards points/cash
  const handleApproveChore = useCallback((completionId: string) => {
    const completion = completions.find(c => c.id === completionId);
    if (!completion) return;

    const chore = chores.find(c => c.id === completion.choreId);
    if (!chore) return;

    // Update completion status to approved
    setCompletions(prev =>
      prev.map(c =>
        c.id === completionId ? { ...c, status: "approved" as const } : c
      )
    );

    // Award points (only for points-based chores, cash is tracked separately)
    if (chore.rewardType === "points") {
      setFamilyMembers(members =>
        members.map(m =>
          m.id === completion.kidId
            ? { ...m, points: m.points + chore.rewardValue }
            : m
        )
      );
      // Update currentUser if it's the same kid
      if (currentUser.id === completion.kidId) {
        setCurrentUser(user => ({ ...user, points: user.points + chore.rewardValue }));
      }
    }
  }, [completions, chores, currentUser.id]);

  // Parent rejects a pending chore - removes it
  const handleRejectChore = useCallback((completionId: string) => {
    setCompletions(prev => prev.filter(c => c.id !== completionId));
  }, []);

  // Prize handlers
  const handleAddPrize = useCallback((prize: Omit<Prize, "id">) => {
    const newPrize: Prize = {
      ...prize,
      id: `prize-${Date.now()}`,
    };
    setPrizes(prev => [...prev, newPrize]);
  }, []);

  const handleDeletePrize = useCallback((id: string) => {
    setPrizes(prev => prev.filter(p => p.id !== id));
  }, []);

  const handleRedeemPrize = useCallback((prizeId: string) => {
    const prize = prizes.find(p => p.id === prizeId);
    if (!prize || currentUser.points < prize.pointsCost) return;

    // Deduct points
    const newPoints = currentUser.points - prize.pointsCost;
    setFamilyMembers(members =>
      members.map(m => (m.id === currentUser.id ? { ...m, points: newPoints } : m))
    );
    setCurrentUser(user => ({ ...user, points: newPoints }));

    // Record redemption
    setRedemptions(prev => [
      ...prev,
      {
        id: `redemption-${Date.now()}`,
        prizeId,
        kidId: currentUser.id,
        redeemedAt: new Date().toISOString(),
        fulfilled: false,
      },
    ]);

    // Show success feedback
    alert(`${currentUser.name} redeemed: ${prize.name}!`);
  }, [prizes, currentUser]);

  // Update kid points (for parent adjustments)
  const handleUpdateKidPoints = useCallback((kidId: string, points: number) => {
    const newPoints = Math.max(0, points);
    setFamilyMembers(members =>
      members.map(m => (m.id === kidId ? { ...m, points: newPoints } : m))
    );
    if (currentUser.id === kidId) {
      setCurrentUser(user => ({ ...user, points: newPoints }));
    }
  }, [currentUser.id]);

  // Handle user change and sync points
  const handleUserChange = useCallback((user: FamilyMember) => {
    // Get the latest points from familyMembers
    const updatedUser = familyMembers.find(m => m.id === user.id);
    setCurrentUser(updatedUser || user);
  }, [familyMembers]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-border">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-base font-bold text-foreground">ChoreChamp</span>
              {isParent ? (
                <span className="text-[10px] text-amber-500 font-semibold flex items-center gap-1">
                  <Shield className="w-2.5 h-2.5" />
                  Parent Mode
                </span>
              ) : (
                <span className="text-[10px] text-emerald-500 font-medium">
                  {currentUser.name}&apos;s Dashboard
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <UserSwitcher
              familyMembers={familyMembers}
              currentUser={currentUser}
              onUserChange={handleUserChange}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-6 pb-16">
        {isParent ? (
          <ParentDashboard
            kids={kids}
            chores={chores}
            prizes={prizes}
            completions={completions}
            onAddChore={handleAddChore}
            onDeleteChore={handleDeleteChore}
            onAddPrize={handleAddPrize}
            onDeletePrize={handleDeletePrize}
            onUpdateKidPoints={handleUpdateKidPoints}
            onApproveChore={handleApproveChore}
            onRejectChore={handleRejectChore}
          />
        ) : (
          <KidDashboard
            currentKid={currentUser}
            chores={chores}
            prizes={prizes}
            completions={completions}
            onToggleChore={handleToggleChore}
            onRedeemPrize={handleRedeemPrize}
          />
        )}
      </main>
    </div>
  );
}

export default function Page() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
