"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function T({ children }: { children: string }) {
  const { t } = useLanguage();
  return <>{t(children)}</>;
}
