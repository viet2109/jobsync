import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui";
import { cn } from "@/utils/cn";
import { Sparkles, X } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { MAX_SKILLS, SKILL_SUGGESTIONS } from "../constants/skillSuggestions";
import { useUpdateSkills } from "../hooks/useUpdateSkills";
import type { CandidateProfile } from "../types/candidate-profile.types";

interface SkillsEditorProps {
  profile: CandidateProfile | undefined;
}

function haveSameSkills(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  return b.every((skill) => setA.has(skill));
}

export function SkillsEditor({ profile }: SkillsEditorProps) {
  const updateSkills = useUpdateSkills();
  const [skills, setSkills] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const hasHydrated = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Chỉ đồng bộ lại `skills` từ server khi: (a) lần đầu có data, hoặc
  // (b) hiện tại chưa có thay đổi dở dang chưa lưu (so bằng haveSameSkills
  // với data cũ). Guard này ngăn 1 refetch nền (window refocus, invalidate
  // sau mutation khác...) âm thầm xoá skill người dùng vừa thêm/xoá mà chưa
  // bấm "Lưu kỹ năng".
  //
  // eslint-disable-next-line react-hooks/exhaustive-deps -- cố ý chỉ theo
  // dõi profile.skills, không theo dõi `skills`/isDirty để tránh loop.
  useEffect(() => {
    if (!profile?.skills) return;
    const isDirty = !haveSameSkills(skills, profile.skills);
    if (hasHydrated.current && isDirty) return;

    setSkills(profile.skills);
    hasHydrated.current = true;
  }, [profile?.skills]);

  // Đóng dropdown gợi ý khi click ra ngoài khu vực input — trước đó dropdown
  // chỉ ẩn khi query rỗng, nên nếu người dùng gõ dở rồi click sang mục khác
  // (vd. cuộn xuống AccountSettingsForm) thì dropdown vẫn treo lơ lửng đè
  // lên nội dung phía dưới.
  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setQuery("");
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return SKILL_SUGGESTIONS.filter(
      (skill) =>
        skill.toLowerCase().includes(lowerQuery) && !skills.includes(skill),
    ).slice(0, 6);
  }, [query, skills]);

  const cvSkillsToImport = useMemo(() => {
    return (profile?.cvParsedSkills ?? []).filter(
      (skill) => !skills.includes(skill),
    );
  }, [profile?.cvParsedSkills, skills]);

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed || skills.includes(trimmed) || skills.length >= MAX_SKILLS)
      return;
    setSkills((current) => [...current, trimmed]);
    setQuery("");
  };

  const removeSkill = (skill: string) => {
    setSkills((current) => current.filter((item) => item !== skill));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkill(query);
    } else if (event.key === "Backspace" && !query && skills.length > 0) {
      removeSkill(skills[skills.length - 1]);
    }
  };

  const isDirty = !haveSameSkills(skills, profile?.skills ?? []);

  return (
    <Card
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-32 rounded-2xl"
    >
      <CardHeader>
        <h2
          id="skills-heading"
          className="text-lg font-semibold tracking-tight text-text-primary"
        >
          Kỹ năng
        </h2>
        <CardDescription>
          Kỹ năng là yếu tố chính để tính match score với job — càng đầy đủ, gợi
          ý job càng chính xác.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {cvSkillsToImport.length > 0 ? (
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl bg-accent-subtle p-3">
            <Sparkles
              className="size-4 shrink-0 text-accent-on-subtle"
              aria-hidden="true"
            />
            <span className="text-sm text-accent-on-subtle">
              Phát hiện từ CV:
            </span>
            {cvSkillsToImport.map((skill) => (
              <button
                key={skill}
                type="button"
                onClick={() => addSkill(skill)}
                className="rounded-full border border-accent/30 bg-surface px-2.5 py-1 text-xs font-medium text-accent-on-subtle transition-colors hover:bg-accent-muted"
              >
                + {skill}
              </button>
            ))}
          </div>
        ) : null}

        <div ref={containerRef} className="relative">
          <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-lg border border-border-default bg-surface px-3 py-2 focus-within:border-border-focus focus-within:ring-4 focus-within:ring-primary/10">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="primary"
                className="gap-1 py-1 text-sm font-medium text-primary-on-subtle"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Xoá kỹ năng ${skill}`}
                  className="rounded-full p-0.5 hover:bg-primary-muted"
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </Badge>
            ))}
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={skills.length >= MAX_SKILLS}
              placeholder={
                skills.length >= MAX_SKILLS
                  ? `Đã đạt tối đa ${MAX_SKILLS} kỹ năng`
                  : "Thêm kỹ năng, nhấn Enter"
              }
              className="min-w-40 flex-1 border-none bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-0"
            />
          </div>

          {suggestions.length > 0 ? (
            <ul className="absolute z-dropdown mt-1 w-full overflow-hidden rounded-lg border border-border-default bg-surface shadow-md">
              {suggestions.map((skill) => (
                <li key={skill}>
                  <button
                    type="button"
                    onClick={() => addSkill(skill)}
                    className="w-full px-3.5 py-2 text-left text-sm text-text-primary hover:bg-surface-hover"
                  >
                    {skill}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-text-tertiary">
            {skills.length}/{MAX_SKILLS} kỹ năng
          </span>
          <div className="flex items-center gap-3">
            {isDirty && !updateSkills.isPending ? (
              <span className="text-sm text-text-tertiary">
                Có thay đổi chưa lưu
              </span>
            ) : null}
            <Button
              type="button"
              onClick={() => updateSkills.mutate(skills)}
              disabled={!isDirty || updateSkills.isPending}
              isLoading={updateSkills.isPending}
              className={cn(!isDirty && "disabled:opacity-50")}
            >
              Lưu kỹ năng
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
