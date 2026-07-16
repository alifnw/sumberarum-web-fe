import { notFound } from "next/navigation";
import { AdminResourceForm } from "@/components/admin/resource-form";
import { adminResourceMap } from "@/lib/admin-config";
import { getAdminSession } from "@/lib/admin-server";

export default async function EditAdminResourcePage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource: key, id } = await params;
  const resource = adminResourceMap.get(key);
  if (!resource) notFound();
  const user = await getAdminSession();
  if (resource.superAdminOnly && user?.role?.name !== "super_admin") notFound();
  return (
    <AdminResourceForm
      recordId={id}
      resource={resource}
      role={user?.role?.name}
    />
  );
}
