"use client";

import React, { useState } from "react";
import "./PortfolioGrid.css";
import {
  ProfileInfo,
  SkillGroup,
  PortfolioItem,
  profileInfo,
  skillGroups,
  portfolioItems,
} from "../data/projects";

interface PortfolioGridProps {
  profile?: ProfileInfo;
  skills?: SkillGroup[];
  items?: PortfolioItem[];
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  profile = profileInfo,
  skills = skillGroups,
  items = portfolioItems,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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
        {/* 1. THÔNG TIN LIÊN LẠC & HERO */}
        <header className="pf-hero">
          <div className="pf-hero-main">
            <div>
              <div className="pf-badge">
                <span className="pf-dot" />
                <span>{profile.location}</span>
              </div>
              <h1 className="pf-name">{profile.name}</h1>
              <p className="pf-role">{profile.role}</p>
              <p className="pf-bio">{profile.bio}</p>
            </div>

            <div className="pf-hero-cta">
              <a href="#projects" className="pf-cta-primary">
                Xem dự án & trang đã tạo
              </a>
              <a href="#skills" className="pf-cta-ghost">
                Kỹ năng công nghệ
              </a>
            </div>
          </div>

          <aside className="pf-contact-panel" aria-label="Thông tin liên lạc">
            <div>
              <h2 className="pf-contact-heading">Thông tin liên lạc</h2>
              <p className="pf-contact-sub">
                Kết nối trực tiếp qua email, mạng xã hội hoặc số điện thoại.
              </p>

              <div className="pf-contact-items">
                {profile.contacts.map((contact) => {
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
                          {isCopied ? "Đã copy" : "Copy"}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </header>

        {/* 2. KỸ NĂNG */}
        <section id="skills" className="pf-section">
          <div className="pf-section-header">
            <h2 className="pf-section-title">Kỹ năng</h2>
            <span className="pf-section-hint">Nền tảng & công cụ sử dụng</span>
          </div>

          <div className="pf-skills-strip">
            {skills.map((group) => (
              <div key={group.category} className="pf-skill-row">
                <h3 className="pf-skill-cat">{group.category}</h3>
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
        </section>

        {/* 3. DỰ ÁN */}
        <section id="projects" className="pf-section">
          <div className="pf-section-header">
            <h2 className="pf-section-title">Dự án & Trang đã tạo</h2>
            <span className="pf-section-hint">{items.length} mục</span>
          </div>

          <div className="pf-projects-grid">
            {items.map((item, index) => {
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
                        <span className="pf-featured-pill">Nổi bật</span>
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
                        Mở trang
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
                            : "Xem repo"}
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