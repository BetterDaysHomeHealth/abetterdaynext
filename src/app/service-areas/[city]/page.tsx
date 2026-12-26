import { notFound } from "next/navigation";
import { CityLandingPage } from "@/components/CityLandingPage";
import { pageMetadata } from "@/lib/metadata";
import { getServiceArea, SERVICE_AREAS, serviceAreaPath } from "@/lib/service-areas";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({ city: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const area = getServiceArea(city);
  if (!area) return {};
  return pageMetadata({
    title: area.title,
    description: area.description,
    path: serviceAreaPath(area.slug),
  });
}

export default async function ServiceAreaCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const area = getServiceArea(city);
  if (!area) notFound();
  return <CityLandingPage area={area} />;
}
