import { notFound } from "next/navigation";
import LabGrid from "./LabGrid";

/* Internal preview of every registered screen for an app. Not linked from the site. */
export const metadata = { robots: { index: false } };

export default async function Lab({ params }: { params: Promise<{ app: string }> }) {
  const { app } = await params;
  if (app !== "oja" && app !== "sooner" && app !== "lastthings") notFound();
  return <LabGrid app={app} />;
}
