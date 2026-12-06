import type { ReactNode } from "react";
import { SnowtraceDocument } from "../_site/document";

export default function Layout({ children }: { children: ReactNode }) {
  return <SnowtraceDocument lang="zh-CN">{children}</SnowtraceDocument>;
}
