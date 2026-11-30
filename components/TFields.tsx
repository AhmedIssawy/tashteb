"use client";

import { useLanguage } from "@/components/LanguageProvider";

type InputProps = {
  id: string;
  name: string;
  type?: string;
  placeholder: string;
  required?: boolean;
};

export function TInput({ id, name, type = "text", placeholder, required }: InputProps) {
  const { t } = useLanguage();
  return <input id={id} name={name} type={type} placeholder={t(placeholder)} required={required} />;
}

export function TTextarea({ id, name, placeholder }: Omit<InputProps, "type" | "required">) {
  const { t } = useLanguage();
  return <textarea id={id} name={name} placeholder={t(placeholder)} />;
}
