import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/i18n";
import { isValidPhone, verifyCaptcha } from "@/lib/form-rules";
import { submitBooking } from "@/lib/requests.functions";

import { CaptchaField } from "./CaptchaField";
import { useCaptcha } from "./useCaptcha";

export function BookingForm() {
  const { t, lang } = useI18n();
  const captcha = useCaptcha();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const send = useServerFn(submitBooking);
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) {
        setDone(true);
        setName("");
        setPhone("");
        setService("");
        setMessage("");
        setConsent(false);
      } else {
        setError(result.error === "captcha" ? t.errors.captcha : t.errors.server);
      }
      captcha.refresh();
    },
    onError: () => {
      setError(t.errors.server);
      captcha.refresh();
    },
  });

  const consentText = `${t.booking.consentPre}${t.booking.consentPolicy}${t.booking.consentMid}${t.booking.consentWithdraw}${t.booking.consentPost}`;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const challenge = captcha.challenge;
    if (name.trim().length < 2) return setError(t.errors.name);
    if (!isValidPhone(phone)) return setError(t.errors.phone);
    if (!challenge || !verifyCaptcha({ ...challenge, answer: Number(captcha.answer || "0") })) {
      captcha.refresh();
      return setError(t.errors.captcha);
    }
    if (!consent) return setError(t.errors.consent);
    mutation.mutate({
      data: {
        name,
        phone,
        service,
        message,
        lang,
        consent: true,
        consentText,
        website,
        captcha: { ...challenge, answer: Number(captcha.answer) },
      },
    });
  }

  if (done) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-3xl bg-card p-8 text-card-foreground shadow-card">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-2xl font-bold">{t.booking.successTitle}</h3>
        <p className="text-muted-foreground">{t.booking.successText}</p>
        <Button variant="outline" className="rounded-full" onClick={() => setDone(false)}>
          {t.booking.again}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-3xl bg-card p-6 text-card-foreground shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="booking-name">{t.booking.name}</Label>
          <Input
            id="booking-name"
            autoComplete="given-name"
            maxLength={100}
            placeholder={t.booking.namePlaceholder}
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="h-11"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="booking-phone">{t.booking.phone}</Label>
          <Input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            placeholder="+7 (___) ___-__-__"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="h-11"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="booking-service">{t.booking.service}</Label>
        <Select value={service} onValueChange={setService}>
          <SelectTrigger id="booking-service" className="h-11">
            <SelectValue placeholder={t.booking.servicePlaceholder} />
          </SelectTrigger>
          <SelectContent>
            {t.services.items.map((item) => (
              <SelectItem key={item.title} value={item.title}>
                {item.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="booking-message">{t.booking.message}</Label>
        <Textarea
          id="booking-message"
          rows={3}
          maxLength={1000}
          placeholder={t.booking.messagePlaceholder}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>
      {/* Honeypot: hidden from people, filled by bots. */}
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
        id="booking-captcha"
        challenge={captcha.challenge}
        value={captcha.answer}
        onChange={captcha.setAnswer}
        onRefresh={captcha.refresh}
      />
      <div className="flex items-start gap-3">
        <Checkbox
          id="booking-consent"
          checked={consent}
          onCheckedChange={(value) => setConsent(value === true)}
          className="mt-0.5"
        />
        <Label htmlFor="booking-consent" className="block text-sm font-normal leading-relaxed text-muted-foreground">
          {t.booking.consentPre}
          <Link to="/privacy" className="font-medium text-primary underline underline-offset-4">
            {t.booking.consentPolicy}
          </Link>
          {t.booking.consentMid}
          <Link to="/privacy" hash="withdraw" className="font-medium text-primary underline underline-offset-4">
            {t.booking.consentWithdraw}
          </Link>
          {t.booking.consentPost}
        </Label>
      </div>
      {error ? (
        <p role="alert" className="rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <Button type="submit" disabled={mutation.isPending} className="h-12 w-full rounded-full text-base font-semibold shadow-elegant">
        {mutation.isPending ? t.booking.sending : t.booking.submit}
      </Button>
    </form>
  );
}
