import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminDashboard } from "./admin-dashboard";

export default async function AdminHomePage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return <AdminDashboard email={session.email} />;
}
