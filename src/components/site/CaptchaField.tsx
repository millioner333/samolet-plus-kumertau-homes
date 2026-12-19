import { RefreshCw } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/i18n";
import type { CaptchaChallenge } from "@/lib/form-rules";

type Props = {
  id: string;
  challenge: CaptchaChallenge | null;
  value: string;
  onChange: (value: string) => void;
  onRefresh: () => void;
};

export function CaptchaField({ id, challenge, value, onChange, onRefresh }: Props) {
  const { t } = useI18n();
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {t.captcha.label} {challenge ? `${challenge.a} + ${challenge.b}` : "…"}?
      </Label>
      <div className="flex items-center gap-2">
        <Input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          maxLength={2}
          placeholder={t.captcha.answer}
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
          className="h-11 w-28 bg-card"
        />
        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="size-3.5" />
          {t.captcha.refresh}
        </button>
      </div>
    </div>
  );
}
