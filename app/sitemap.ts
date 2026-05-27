const siteUrl = "https://www.sqlflow.studio";

export default function sitemap() {
  return [
    {
      url: `${siteUrl.replace(/\/$/, "")}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
