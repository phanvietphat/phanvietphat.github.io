"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import "./PortfolioGrid.css";
import type {
  Locale,
  PortfolioItem,
  ProfileInfo,
  SkillGroup,
} from "@/data/types";
import {
  portfolioItemsByLocale,
  profileInfoByLocale,
  skillGroups,
  learningSkills,
} from "@/data/projects";

interface PortfolioGridProps {
  locale?: Locale;
  profile?: ProfileInfo;
  skills?: SkillGroup[];
  learning?: string[];
  items?: PortfolioItem[];
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  locale = "vi",
  profile,
  skills = skillGroups,
  learning = learningSkills,
  items,
}) => {
  const t = useTranslations();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const currentProfile = profile ?? profileInfoByLocale[locale];
  const currentItems = items ?? portfolioItemsByLocale[locale];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="pf-page">
      <div className="pf-container">
        <div className="pf-topbar">
          <div className="pf-lang-switch" role="group" aria-label="Language">
            <Link
              href="/vi"
              onClick={() => localStorage.setItem("pf-locale", "vi")}
              className={`pf-lang-btn ${
                locale === "vi" ? "pf-lang-btn--active" : ""
              }`}
              aria-current={locale === "vi" ? "page" : undefined}
            >
              VI
            </Link>
            <Link
              href="/en"
              onClick={() => localStorage.setItem("pf-locale", "en")}
              className={`pf-lang-btn ${
                locale === "en" ? "pf-lang-btn--active" : ""
              }`}
              aria-current={locale === "en" ? "page" : undefined}
            >
              EN
            </Link>
          </div>
        </div>

        {/* 1. THÔNG TIN LIÊN LẠC & HERO */}
        <header className="pf-hero">
          <div className="pf-hero-main">
            <div>
              <div className="pf-badge">
                <span className="pf-dot" />
                <span>{currentProfile.location}</span>
              </div>
              <h1 className="pf-name">{currentProfile.name}</h1>
              <p className="pf-role">{currentProfile.role}</p>
              <p className="pf-bio">{currentProfile.bio}</p>
            </div>

            <div className="pf-hero-cta">
              <a href="#projects" className="pf-cta-primary">
                {t("hero.ctaProjects")}
              </a>
              <a href="#skills" className="pf-cta-ghost">
                {t("hero.ctaSkills")}
              </a>
            </div>
          </div>

          <aside className="pf-contact-panel" aria-label={t("contact.heading")}>
            <div>
              <h2 className="pf-contact-heading">{t("contact.heading")}</h2>
              <p className="pf-contact-sub">{t("contact.sub")}</p>

              <div className="pf-contact-items">
                {currentProfile.contacts.map((contact) => {
                  const isExternal = contact.href.startsWith("http");
                  const isCopied = copiedKey === contact.label;

                  return (
                    <div key={contact.label} className="pf-contact-row">
                      <a
                        href={contact.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="pf-contact-link"
                      >
                        <span className="pf-contact-key">{contact.label}</span>
                        <span className="pf-contact-val">{contact.value}</span>
                      </a>

                      {contact.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(contact.label, contact.value)}
                          className="pf-copy-btn"
                        >
                          {isCopied ? t("contact.copied") : t("contact.copy")}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </header>

        {/* 2. KỸ NĂNG & ĐANG HỌC */}
        <section id="skills" className="pf-section">
          <div className="pf-section-header">
            <h2 className="pf-section-title">{t("skills.sectionTitle")}</h2>
            <span className="pf-section-hint">{t("skills.sectionHint")}</span>
          </div>

          <div className="pf-skills-grid">
            <div className="pf-skill-card">
              <div className="pf-skill-card-head">
                <h3 className="pf-skill-card-title">{t("skills.cardSkills")}</h3>
              </div>

              <div className="pf-skills-strip">
                {skills.map((group) => (
                  <div key={group.category} className="pf-skill-row">
                    <h4 className="pf-skill-cat">{group.category}</h4>
                    <div className="pf-tags">
                      {group.skills.map((skill) => (
                        <span key={skill} className="pf-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pf-skill-card pf-skill-card--learning">
              <div className="pf-skill-card-head">
                <h3 className="pf-skill-card-title">{t("skills.cardLearning")}</h3>
                <span className="pf-learning-pill">{t("skills.learningPill")}</span>
              </div>

              <div className="pf-skills-strip">
                <div className="pf-skill-row pf-skill-row--compact">
                  <div className="pf-tags">
                    {learning.map((item) => (
                      <span key={item} className="pf-tag pf-tag--learning">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. DỰ ÁN */}
        <section id="projects" className="pf-section">
          <div className="pf-section-header">
            <h2 className="pf-section-title">{t("projects.sectionTitle")}</h2>
            <span className="pf-section-hint">
              {t("projects.count", { count: currentItems.length })}
            </span>
          </div>

          <div className="pf-projects-grid">
            {currentItems.map((item, index) => {
              const orderNumber = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={item.id}
                  className={`pf-project-card ${
                    item.featured ? "pf-project-card--featured" : ""
                  }`}
                >
                  <div>
                    <div className="pf-card-top">
                      <span className="pf-index">#{orderNumber}</span>
                      {item.featured && (
                        <span className="pf-featured-pill">
                          {t("projects.featured")}
                        </span>
                      )}
                    </div>

                    <h3 className="pf-project-title">{item.title}</h3>
                    <p className="pf-project-desc">{item.description}</p>

                    {item.techStack && item.techStack.length > 0 && (
                      <div className="pf-tech-list">
                        {item.techStack.map((tech) => (
                          <span key={tech} className="pf-tech-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pf-actions">
                    {item.url ? (
                      <a
                        href={item.url}
                        className="pf-btn-primary"
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                      >
                        {t("projects.openSite")}
                      </a>
                    ) : (
                      item.repos &&
                      item.repos.length > 0 && (
                        <a
                          href={item.repos[0].href}
                          className="pf-btn-primary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.repos.length > 1
                            ? `Repo: ${item.repos[0].label}`
                            : t("projects.viewRepo")}
                        </a>
                      )
                    )}

                    {item.repos &&
                      item.repos.slice(item.url ? 0 : 1).map((repo) => (
                        <a
                          key={repo.href}
                          href={repo.href}
                          className="pf-btn-secondary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {repo.label}
                        </a>
                      ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};