import React from "react";
import { setRequestLocale } from "next-intl/server";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import {
  learningSkills,
  portfolioItemsByLocale,
  profileInfoByLocale,
  skillGroups,
} from "@/data/projects";

export function generateStaticParams() {
  return [{ locale: "vi" }, { locale: "en" }];
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const safeLocale = locale === "en" ? "en" : "vi";

  return (
    <PortfolioGrid
      locale={safeLocale}
      profile={profileInfoByLocale[safeLocale]}
      skills={skillGroups}
      learning={learningSkills}
      items={portfolioItemsByLocale[safeLocale]}
    />
  );
}