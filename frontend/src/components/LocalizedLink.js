"use client";

import Link from "next/link";
import { useLocale } from "next-intl";

export default function LocalizedLink({ href, ...props }) {
  const locale = useLocale();

  const prefix = locale === "en" ? "" : `/${locale}`;

  const localizedHref =
    href === "/"
      ? prefix || "/"
      : `${prefix}${href}`;

  return <Link href={localizedHref} {...props} />;
}
