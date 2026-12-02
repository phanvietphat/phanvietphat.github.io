"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("pf-locale");
    const target = saved === "en" ? "/en" : "/vi";
    router.replace(target);
  }, [router]);

  return (
    <html lang="vi">
      <body>
        <noscript>
          <meta httpEquiv="refresh" content="0;url=/vi" />
        </noscript>
      </body>
    </html>
  );
}