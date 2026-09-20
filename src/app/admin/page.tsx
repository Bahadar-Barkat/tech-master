import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminProductsPanel } from "./admin-products-panel";

export default async function AdminHomePage() {
  const session = await getSession();
  if (!session) redirect("/admin/login");

  return <AdminProductsPanel email={session.email} />;
}
