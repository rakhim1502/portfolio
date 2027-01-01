"use client";

import React from "react";
import { Mail, Send } from "lucide-react";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { Button } from "./ui/button";
import { config } from "@/data/config";

type Errors = { name?: string; message?: string };

/**
 * Serversiz forma: xabarni tayyorlab, mehmonning Telegrami yoki pochtasida
 * ochib beradi. Kalit yoki sozlash kerak emas.
 */
const ContactForm = () => {
  const [name, setName] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<Errors>({});

  const send = (via: "telegram" | "email") => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Ismingizni yozing";
    if (message.trim().length < 10) next.message = "Loyihangiz haqida kamida bir jumla yozing";
    setErrors(next);
    if (next.name || next.message) return;

    const text = `Salom, men ${name.trim()}.\n\n${message.trim()}`;
    if (via === "telegram") {
      window.open(`${config.social.telegram}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      return;
    }
    const subject = encodeURIComponent("Portfolio orqali xabar");
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
  };

  return (
    <form
      noValidate
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        send("telegram");
      }}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Ismingiz</Label>
        <Input
          id="name"
          type="text"
          autoComplete="name"
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={(event) => {
            setName(event.target.value);
            setErrors((previous) => ({ ...previous, name: undefined }));
          }}
        />
        {errors.name && <p id="name-error" className="text-sm text-red-300">{errors.name}</p>}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Xabaringiz</Label>
        <Textarea
          id="message"
          placeholder="Menga onlayn do‘kon kerak edi..."
          value={message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => {
            setMessage(event.target.value);
            setErrors((previous) => ({ ...previous, message: undefined }));
          }}
        />
        {errors.message && <p id="message-error" className="text-sm text-red-300">{errors.message}</p>}
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" className="h-12 flex-1 gap-2 text-base">
          <Send className="size-4" aria-hidden="true" />
          Telegram’da yuborish
        </Button>
        <Button type="button" variant="outline" className="h-12 flex-1 gap-2 text-base" onClick={() => send("email")}>
          <Mail className="size-4" aria-hidden="true" />
          Email’da yuborish
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
