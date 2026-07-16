import { AdminDashboard } from "@/components/admin/dashboard";
import { getAdminSession } from "@/lib/admin-server";

export default async function AdminDashboardPage() {
  const user = await getAdminSession();
  if (!user) return null;
  return <AdminDashboard user={user} />;
}
