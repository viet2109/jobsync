import { Card, CardContent } from "@/components/ui";
import { CheckCircle2, Circle, PartyPopper } from "lucide-react";
import {
  getProfileChecklist,
  getProfileCompletionPercent,
} from "../utils/profileCompletion";
import type { CandidateProfile } from "../types/candidate-profile.types";

interface ProfileCompletionCardProps {
  profile: CandidateProfile | undefined;
}

export function ProfileCompletionCard({ profile }: ProfileCompletionCardProps) {
  const checklist = getProfileChecklist(profile);
  const percent = getProfileCompletionPercent(profile);
  const isComplete = percent === 100;

  return (
    <Card className="rounded-2xl">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-text-primary">
            Độ hoàn thiện hồ sơ
          </h2>
          <span className="text-sm font-semibold text-primary">{percent}%</span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${percent}%` }}
          />
        </div>

        {isComplete ? (
          <p className="mt-4 flex items-center gap-2 text-sm text-text-secondary">
            <PartyPopper className="size-4 text-accent" aria-hidden="true" />
            Hồ sơ đã hoàn thiện — nhà tuyển dụng sẽ thấy bạn nổi bật hơn.
          </p>
        ) : (
          <ul className="mt-4 space-y-2.5">
            {checklist.map((item) => (
              <li key={item.key} className="flex items-center gap-2 text-sm">
                {item.isDone ? (
                  <CheckCircle2
                    className="size-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="size-4 shrink-0 text-text-disabled"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={
                    item.isDone
                      ? "text-text-secondary line-through"
                      : "text-text-primary"
                  }
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
