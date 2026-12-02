import type {
  Locale,
  PortfolioItem,
  ProfileInfo,
  SkillGroup,
} from "./types";

export const profileInfoByLocale: Record<Locale, ProfileInfo> = {
  vi: {
    name: "Phan Việt Phát",
    role: "Full-Stack Software Engineer",
    bio: "Tập trung xây dựng hệ thống API hiệu năng cao, ứng dụng website full-stack và triển khai dịch vụ ổn định trên môi trường thực tế.",
    location: "Rạch Giá, An Giang, Việt Nam",
    contacts: [
      {
        label: "Email",
        value: "phanvietphat27082004@gmail.com",
        href: "mailto:phanvietphat27082004@gmail.com",
        copyable: true,
      },
      {
        label: "GitHub",
        value: "github.com/phanvietphat",
        href: "https://github.com/phanvietphat",
      },
      {
        label: "Điện thoại",
        value: "0857078804",
        href: "tel:+84857078804",
        copyable: true,
      },
    ],
  },
  en: {
    name: "Phan Việt Phát",
    role: "Full-Stack Software Engineer",
    bio: "Focused on building high-performance APIs, full-stack web applications, and reliable deployments in real-world environments.",
    location: "Rach Gia, An Giang, Vietnam",
    contacts: [
      {
        label: "Email",
        value: "phanvietphat27082004@gmail.com",
        href: "mailto:phanvietphat27082004@gmail.com",
        copyable: true,
      },
      {
        label: "GitHub",
        value: "github.com/phanvietphat",
        href: "https://github.com/phanvietphat",
      },
      {
        label: "Phone",
        value: "0857078804",
        href: "tel:+84857078804",
        copyable: true,
      },
    ],
  },
};

export const profileInfo: ProfileInfo = profileInfoByLocale.vi;

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["C#", "Java", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      "ASP.NET Core",
      "Entity Framework Core",
      "Next.js",
      "React",
      "React Native",
      "Tailwind CSS",
    ],
  },
  {
    category: "Databases & Messaging",
    skills: ["PostgreSQL", "MySQL", "Redis", "RabbitMQ", "Hangfire"],
  },
  {
    category: "DevOps & Tooling",
    skills: ["Docker", "Docker Compose", "Git", "GitHub Actions"],
  },
];

export const learningSkills: string[] = ["NestJS", "Cloudflare Tunnel"];

export const portfolioItemsByLocale: Record<Locale, PortfolioItem[]> = {
  vi: [
    {
      id: "auticare",
      title: "AutiCare — Hệ thống quản lý trẻ rối loạn phổ tự kỷ",
      description:
        "Nền tảng quản lý, theo dõi can thiệp và hỗ trợ chăm sóc trẻ tự kỷ, triển khai bằng Docker Compose và Cloudflare Tunnel.",
      techStack: [
        "ASP.NET Core",
        "EF Core",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Hangfire",
        "Next.js",
        "React Native",
      ],
      repos: [
        {
          label: "Backend Repo",
          href: "https://gitlab.com/lnanh2k4-fptu/term-9/sep490/auticare-backend",
        },
        {
          label: "Web Repo",
          href: "https://gitlab.com/lnanh2k4-fptu/term-9/sep490/auticare-frontend",
        },
      ],
      featured: true,
      external: true,
    },
    {
      id: "english-consultation-blogger",
      title: "Cổng thông tin & Đăng ký tư vấn Tiếng Anh",
      description:
        "Website đa trang trên Blogger với custom XML theme, tích hợp Google Sheets, Google Drive và Google Apps Script quản lý tài liệu và tự động hóa email đăng ký tư vấn.",
      techStack: [
        "Blogger XML",
        "Google Apps Script",
        "Google Sheets",
        "Google Drive",
      ],
      url: "https://ten-trung-tam.blogspot.com",
      external: true,
    },
  ],
  en: [
    {
      id: "auticare",
      title: "AutiCare — Autism Spectrum Disorder Management System",
      description:
        "Platform for managing, tracking interventions, and supporting care for children with ASD, deployed with Docker Compose and Cloudflare Tunnel.",
      techStack: [
        "ASP.NET Core",
        "EF Core",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Hangfire",
        "Next.js",
        "React Native",
      ],
      repos: [
        {
          label: "Backend Repo",
          href: "https://gitlab.com/lnanh2k4-fptu/term-9/sep490/auticare-backend",
        },
        {
          label: "Web Repo",
          href: "https://gitlab.com/lnanh2k4-fptu/term-9/sep490/auticare-frontend",
        },
      ],
      featured: true,
      external: true,
    },
    {
      id: "english-consultation-blogger",
      title: "English Information Portal & Consultation Registration",
      description:
        "Multi-page Blogger website with a custom XML theme integrated with Google Sheets, Google Drive, and Google Apps Script for learning materials and automated consultation emails.",
      techStack: [
        "Blogger XML",
        "Google Apps Script",
        "Google Sheets",
        "Google Drive",
      ],
      url: "https://ten-trung-tam.blogspot.com",
      external: true,
    },
  ],
};

export const portfolioItems: PortfolioItem[] = portfolioItemsByLocale.vi;