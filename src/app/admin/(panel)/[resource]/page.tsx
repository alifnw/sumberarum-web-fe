import { notFound } from "next/navigation";
import { AdminResourceList } from "@/components/admin/resource-list";
import { adminResourceMap } from "@/lib/admin-config";
import { getAdminSession } from "@/lib/admin-server";

export default async function AdminResourcePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource: key } = await params;
  const resource = adminResourceMap.get(key);
  if (!resource) notFound();
  const user = await getAdminSession();
  if (resource.superAdminOnly && user?.role?.name !== "super_admin") notFound();
  return <AdminResourceList resource={resource} role={user?.role?.name} />;
}
