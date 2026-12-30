import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";
import { SERVICE_AREAS, serviceAreaPath } from "@/lib/service-areas";

const routes = [
  "",
  "/about",
  "/services",
  "/conditions",
  "/insurance",
  "/providers",
  "/careers",
  "/contact",
  "/privacy",
  "/family-caregiver-agency-care-hampton-roads",
  "/service-areas",
  ...SERVICE_AREAS.map((area) => serviceAreaPath(area.slug)),
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((path) => ({
    url: `${SITE_URL}${path || "/"}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/service-areas/") ? 0.8 : 0.7,
  }));
}
