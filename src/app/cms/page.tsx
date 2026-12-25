import React from "react";
import type { Metadata } from "next";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { AnmuarCmsDashboard } from "@/components/cms/AnmuarCmsDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ANMUAR CMS",
  robots: { index: false, follow: false },
};

export default async function CmsPage() {
  const authenticated = await isCmsAuthenticated();
  return <AnmuarCmsDashboard initialAuthenticated={authenticated} />;
}
