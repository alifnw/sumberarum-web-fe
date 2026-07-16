import { notFound } from "next/navigation";
import { AdminResourceForm } from "@/components/admin/resource-form";
import { adminResourceMap } from "@/lib/admin-config";
import { getAdminSession } from "@/lib/admin-server";

export default async function NewAdminResourcePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource: key } = await params;
  const resource = adminResourceMap.get(key);
  if (!resource || key === "contact-messages") notFound();
  const user = await getAdminSession();
  if (resource.superAdminOnly && user?.role?.name !== "super_admin") notFound();
  return <AdminResourceForm resource={resource} role={user?.role?.name} />;
}
