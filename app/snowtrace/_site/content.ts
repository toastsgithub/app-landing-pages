import type { Metadata } from "next";

export type Locale = "zh" | "en";

export const paths = {
  zh: "/snowtrace/zh",
  en: "/snowtrace/en",
} satisfies Record<Locale, string>;

export const assetPath = "/snowtrace";

const timelineImage = {
  src: `${assetPath}/timeline.webp`,
  width: 810,
  height: 1800,
};

export const content = {
  zh: {
    brand: "雪泥笔记",
    skip: "跳到正文",
    navigation: "站内导航",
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
    download: {
      href: process.env.SNOWTRACE_ANDROID_URL_ZH,
      label: "下载 Android 版",
      unavailable: "Android 版暂未开放公开下载。",
    },
    preview: {
      ...timelineImage,
      alt: "雪泥笔记时间线的真实截图：按日期排列的咖啡与林间散步图文笔记",
    },
    platform: "为 Android 上的日常记录而设计",
    featuresTitle: "从随手记下，到随时找回",
    photo: {
      title: "用图文记下此刻",
      description: "把一张照片和当时想到的话放进同一篇笔记，和那一天一起留下。",
    },
    calendar: {
      title: "按日期回看",
      description: "打开日历，选中有记录的那一天，就能回到当天的笔记。",
      month: "2026 年 11 月",
      weekdays: ["一", "二", "三", "四", "五", "六", "日"],
    },
    tags: {
      title: "用标签找回笔记",
      description: "给笔记加上「散步」「读书」之类的标签，随时把同一主题的记录放在一起看。",
    },
    story: {
      date: "2026 年 12 月 1 日",
      title: "十二月的第一杯咖啡",
      excerpt: "坐在窗边慢慢喝完，给今天留一点不着急的时间。",
      example: "演示笔记",
      photoAlt: "木桌上的一杯拉花咖啡",
    },
  },
  en: {
    brand: "Snowtrace",
    skip: "Skip to content",
    navigation: "Page navigation",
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
    download: {
      href: process.env.SNOWTRACE_ANDROID_URL_EN,
      label: "Get it for Android",
      unavailable: "A public Android download isn’t available yet.",
    },
    preview: {
      ...timelineImage,
      alt: "Snowtrace timeline in Chinese, showing dated journal entries with photos of coffee and a forest walk",
      caption: "App preview shown in Chinese.",
    },
    platform: "Made for everyday journaling on Android",
    featuresTitle: "Capture it now. Find it later.",
    photo: {
      title: "Save the moment in words and photos",
      description: "Put a photo and the thought that went with it in the same entry, ready to revisit another day.",
    },
    calendar: {
      title: "Go back by date",
      description: "Open the calendar and choose a day with entries to revisit what you wrote.",
      month: "November 2026",
      weekdays: ["M", "T", "W", "T", "F", "S", "S"],
    },
    tags: {
      title: "Find entries by tag",
      description: "Tag your notes with themes like walking or reading, then pull up related entries together.",
    },
    story: {
      date: "December 1, 2026",
      title: "The first coffee of December",
      excerpt: "I sat by the window and finished it slowly, giving myself a few minutes to take the day slowly.",
      example: "Sample journal entry",
      photoAlt: "A cup of latte art on a wooden table",
    },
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
