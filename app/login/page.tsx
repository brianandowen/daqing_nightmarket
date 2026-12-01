import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentAdmin, getCurrentUser, getCurrentVendor } from "@/lib/auth";
import LoginForm from "./LoginForm";

const ROLE_LABEL: Record<string, string> = {
  user: "👤 使用者",
  vendor: "🏪 商家",
  admin: "⚙️ 管理員",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string; err?: string }>;
}) {
  const { role: roleParam, err } = await searchParams;

  const user = await getCurrentUser();
  if (user) redirect("/");
  const vendor = await getCurrentVendor();
  if (vendor && vendor.vendorStatus === "active") redirect("/vendor/dashboard");
  const admin = await getCurrentAdmin();
  if (admin) redirect("/admin");

  let role = roleParam ?? "user";
  if (!["user", "vendor", "admin"].includes(role)) role = "user";

  let pendingError = "";
  if (err === "pending") {
    pendingError = "您的商家帳號尚未通過審核，請聯絡管理員。";
    role = "vendor";
  }

  return (
    <div className="form-card">
      <div style={{ display: "flex", gap: 0, borderBottom: "2px solid var(--border)", marginBottom: 20 }}>
        {(["user", "vendor", "admin"] as const).map((r) => (
          <Link
            key={r}
            href={`/login?role=${r}`}
            style={{
              flex: 1,
              padding: 12,
              textAlign: "center",
              textDecoration: "none",
              ...(role === r
                ? {
                    borderBottom: "3px solid var(--primary)",
                    color: "var(--primary)",
                    fontWeight: "bold",
                    marginBottom: -2,
                  }
                : { color: "#999" }),
            }}
          >
            {ROLE_LABEL[r]}
          </Link>
        ))}
      </div>

      <h1 style={{ textAlign: "center", marginBottom: 20 }}>
        {role === "user" ? "👤 使用者登入" : role === "vendor" ? "🏪 商家登入" : "⚙️ 管理員登入"}
      </h1>

      <LoginForm role={role} pendingError={pendingError} />
    </div>
  );
}
