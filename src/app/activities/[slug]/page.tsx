import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ActivityDetail } from "@/components/activities/ActivityDetail";
import { activities } from "@/data/activities";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => { const { slug } = await params; return activities.find((a) => a.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => activities.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await find(params);
  return a ? { title: a.title, description: a.summary, robots: a.placeholder ? { index: false } : undefined } : {};
}
export default async function Page({ params }: Props) {
  const activity = await find(params);
  if (!activity) notFound();
  return <ActivityDetail activity={activity} />;
}
