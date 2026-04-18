"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDateKey, getWeekDates, DAYS_OF_WEEK } from "@/lib/chore-store";

interface WeekSelectorProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  weekOffset: number;
  onWeekChange: (offset: number) => void;
}

export function WeekSelector({
  selectedDate,
  onSelectDate,
  weekOffset,
  onWeekChange,
}: WeekSelectorProps) {
  const today = new Date();
  const referenceDate = new Date(today);
  referenceDate.setDate(today.getDate() + weekOffset * 7);
  
  const weekDates = getWeekDates(referenceDate);
  const todayKey = formatDateKey(today);

  const monthYear = referenceDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-3">
      {/* Month/Year header with navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onWeekChange(weekOffset - 1)}
          className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Previous week"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-semibold text-foreground">{monthYear}</span>
        <button
          onClick={() => onWeekChange(weekOffset + 1)}
          className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Next week"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 gap-1">
        {weekDates.map((date, index) => {
          const dateKey = formatDateKey(date);
          const isSelected = selectedDate === dateKey;
          const isToday = dateKey === todayKey;
          const dayInfo = DAYS_OF_WEEK[index];

          return (
            <button
              key={dateKey}
              onClick={() => onSelectDate(dateKey)}
              className={cn(
                "flex flex-col items-center py-2 px-1 rounded-xl transition-all",
                "hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected && "bg-emerald-500 text-white hover:bg-emerald-600",
                !isSelected && isToday && "ring-2 ring-emerald-500/50"
              )}
              aria-label={`${dayInfo.fullLabel}, ${date.toLocaleDateString()}`}
              aria-pressed={isSelected}
            >
              <span className={cn(
                "text-[10px] font-medium uppercase",
                isSelected ? "text-white/80" : "text-muted-foreground"
              )}>
                {dayInfo.label}
              </span>
              <span className={cn(
                "text-lg font-bold mt-0.5",
                isSelected ? "text-white" : "text-foreground"
              )}>
                {date.getDate()}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
