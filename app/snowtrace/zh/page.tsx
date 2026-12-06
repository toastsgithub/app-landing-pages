import { snowtraceMetadata } from "../_site/content";
import { LandingPage } from "../_site/landing";

export const metadata = snowtraceMetadata("zh");

export default function Page() {
  return <LandingPage locale="zh" />;
}
