import type { ReactNode } from "react";
import "../../globals.css";

export function SnowtraceDocument({
  lang,
  children,
}: {
  lang: "zh-CN" | "en";
  children: ReactNode;
}) {
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
