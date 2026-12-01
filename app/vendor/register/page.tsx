import { redirect } from "next/navigation";
import { getCurrentVendor } from "@/lib/auth";
import RegisterForm from "./RegisterForm";

export default async function VendorRegisterPage() {
  const vendor = await getCurrentVendor();
  if (vendor) redirect("/vendor/dashboard");

  return (
    <div className="form-card">
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>🏪 申請商家帳號</h1>
      <RegisterForm />
    </div>
  );
}
