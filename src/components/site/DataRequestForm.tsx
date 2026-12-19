import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { verifyCaptcha } from "@/lib/form-rules";
import { submitDataRequest } from "@/lib/requests.functions";

import { CaptchaField } from "./CaptchaField";
import { useCaptcha } from "./useCaptcha";

export function DataRequestForm() {
  const { t, lang } = useI18n();
  const captcha = useCaptcha();
  const [requestType, setRequestType] = useState<"delete" | "withdraw">("delete");
  const [contact, setContact] = useState("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const send = useServerFn(submitDataRequest);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else setError(result.error === "captcha" ? t.errors.captcha : t.errors.server);
      captcha.refresh();
    },
    onError: () => {
      setError(t.errors.server);
      captcha.refresh();
    },
  });

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const challenge = captcha.challenge;
    if (contact.trim().length < 5) return setError(t.errors.contact);
    if (!challenge || !verifyCaptcha({ ...challenge, answer: Number(captcha.answer || "0") })) {
      captcha.refresh();
      return setError(t.errors.captcha);
    }
    if (!consent) return setError(t.errors.consent);
    mutation.mutate({
      data: {
        requestType,
        contact,
        comment,
        lang,
        consent: true,
        website,
        captcha: { ...challenge, answer: Number(captcha.answer) },
      },
    });
  }

  if (done) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-3xl border border-border bg-card p-8">
        <CheckCircle2 className="size-9 text-primary" />
        <h3 className="text-xl font-bold">{t.dataForm.successTitle}</h3>
        <p className="text-muted-foreground">{t.dataForm.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div>
        <h3 className="text-xl font-bold">{t.dataForm.title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{t.dataForm.text}</p>
      </div>
      <div className="space-y-3">
        <Label id="data-type-label">{t.dataForm.type}</Label>
        <RadioGroup
          aria-labelledby="data-type-label"
          value={requestType}
          onValueChange={(value) => setRequestType(value === "withdraw" ? "withdraw" : "delete")}
        >
          <div className="flex items-center gap-3">
            <RadioGroupItem id="data-type-delete" value="delete" />
            <Label htmlFor="data-type-delete" className="font-normal">
              {t.dataForm.typeDelete}
            </Label>
          </div>
          <div className="flex items-center gap-3">
            <RadioGroupItem id="data-type-withdraw" value="withdraw" />
            <Label htmlFor="data-type-withdraw" className="font-normal">
              {t.dataForm.typeWithdraw}
            </Label>
          </div>
        </RadioGroup>
      </div>
      <div className="space-y-2">
        <Label htmlFor="data-contact">{t.dataForm.contact}</Label>
        <Input
          id="data-contact"
          maxLength={200}
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          className="h-11"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="data-comment">{t.dataForm.comment}</Label>
        <Textarea
          id="data-comment"
          rows={3}
          maxLength={1000}
          placeholder={t.dataForm.commentPlaceholder}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </div>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        className="absolute -left-[9999px] size-px opacity-0"
      />
      <CaptchaField
        id="data-captcha"
        challenge={captcha.challenge}
        value={captcha.answer}
        onChange={captcha.setAnswer}
        onRefresh={captcha.refresh}
      />
      <div className="flex items-start gap-3">
        <Checkbox
          id="data-consent"
          checked={consent}
          onCheckedChange={(value) => setConsent(value === true)}
          className="mt-0.5"
        />
        <Label htmlFor="data-consent" className="block text-sm font-normal leading-relaxed text-muted-foreground">
          {t.dataForm.consent}
        </Label>
      </div>
      {error ? (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <Button type="submit" disabled={mutation.isPending} className="h-12 rounded-full px-8 text-base font-semibold">
        {mutation.isPending ? t.booking.sending : t.dataForm.submit}
      </Button>
    </form>
  );
}
