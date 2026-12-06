import type { Metadata } from "next";

export type Locale = "zh" | "en";

export const paths = {
  zh: "/snowtrace/zh",
  en: "/snowtrace/en",
} satisfies Record<Locale, string>;

export const assetPath = "/snowtrace";

export const androidDownloadUrl =
  "https://github.com/toastsgithub/app-landing-pages/releases/download/snowtrace-v1.0.27/snowtrace-v1.0.27-android-arm64-v8a.apk";

const timelineImage = {
  src: `${assetPath}/timeline-multiphoto.webp`,
  width: 594,
  height: 1324,
};

export const content = {
  zh: {
    brand: "雪泥笔记",
    skip: "跳到正文",
    languages: "语言",
    features: "特性",
    stories: "故事",
    eyebrow: "随身日记本",
    title: ["日常有迹，", "随手记下。"],
    lead: "一张照片，一闪而过的念头。",
    introduction: [
      "用图文记下此刻，用日历和标签找回那一天。",
      "雪泥笔记，你的随身日记本。",
    ],
    mobileIntroduction: ["用图文记下此刻，", "用日历和标签找回那一天。"],
    download: {
      label: "下载 Android 版",
      access: "下载需要 GitHub 仓库访问权限。",
    },
    preview: {
      ...timelineImage,
      alt: "雪泥笔记时间线，按日期展示咖啡、街景与树影的多图笔记",
    },
    platform: "为 Android 上的日常记录而设计",
    signature: "雪泥笔记 / 移动应用",
  },
  en: {
    brand: "Snowtrace",
    skip: "Skip to content",
    languages: "Language",
    features: "Features",
    stories: "Stories",
    eyebrow: "Personal journal",
    title: ["Little moments,", "worth keeping."],
    lead: "A photo. A passing thought.",
    introduction: [
      "Save it in words and photos. Find it again by date or tag.",
      "Your everyday journal, wherever you go.",
    ],
    mobileIntroduction: ["Save it in words and photos.", "Find it again by date or tag."],
    download: {
      label: "Get it for Android",
      access: "Requires GitHub repository access.",
    },
    preview: {
      ...timelineImage,
      alt: "Snowtrace timeline in Chinese, showing dated journal entries with multiple photos of coffee, a street, and trees",
      caption: "App preview shown in Chinese.",
    },
    platform: "Made for everyday journaling on Android",
    signature: "Snowtrace / Mobile app",
  },
};

export function snowtraceMetadata(locale: Locale): Metadata {
  const copy = content[locale];
  const origin = process.env.SNOWTRACE_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);

  return {
    metadataBase: origin ? new URL(origin) : undefined,
    title: `${copy.brand} · ${copy.title.join(locale === "zh" ? "" : " ")}`,
    description: copy.introduction.join(locale === "zh" ? "" : " "),
    alternates: {
      canonical: paths[locale],
      languages: { "zh-CN": paths.zh, en: paths.en, "x-default": paths.zh },
    },
    icons: `${assetPath}/icon.png`,
  };
}
