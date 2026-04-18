"use client";

import { ChevronDown, Shield, Star } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { FamilyMember } from "@/lib/chore-store";

interface UserSwitcherProps {
  familyMembers: FamilyMember[];
  currentUser: FamilyMember;
  onUserChange: (user: FamilyMember) => void;
}

export function UserSwitcher({
  familyMembers,
  currentUser,
  onUserChange,
}: UserSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-xl transition-colors",
          "bg-secondary hover:bg-muted border border-border"
        )}
      >
        <span className="text-xl">{currentUser.avatar}</span>
        <div className="text-left">
          <div className="text-sm font-semibold text-foreground flex items-center gap-1">
            {currentUser.name}
            {currentUser.role === "parent" && (
              <Shield className="w-3 h-3 text-amber-500" />
            )}
          </div>
          {currentUser.role === "kid" && (
            <div className="text-xs text-emerald-500 font-medium flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5 fill-current" />
              {currentUser.points} pts
            </div>
          )}
        </div>
        <ChevronDown className={cn(
          "w-4 h-4 text-muted-foreground transition-transform",
          isOpen && "rotate-180"
        )} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="p-2 border-b border-border">
            <p className="text-xs text-muted-foreground font-medium px-2">Switch User</p>
          </div>
          <div className="p-1">
            {familyMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => {
                  onUserChange(member);
                  setIsOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                  "hover:bg-secondary",
                  currentUser.id === member.id && "bg-secondary"
                )}
              >
                <span className="text-2xl">{member.avatar}</span>
                <div className="text-left flex-1">
                  <div className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                    {member.name}
                    {member.role === "parent" && (
                      <span className="text-[10px] bg-amber-500/20 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded-full font-medium flex items-center gap-0.5">
                        <Shield className="w-2.5 h-2.5" />
                        Parent
                      </span>
                    )}
                  </div>
                  {member.role === "kid" && (
                    <div className="text-xs text-emerald-500 font-medium flex items-center gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-current" />
                      {member.points} points
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
