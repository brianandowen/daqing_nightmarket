import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import RegisterForm from "./RegisterForm";

export default async function RegisterPage() {
  const user = await getCurrentUser();
  if (user) redirect("/");

  return (
    <div className="form-card">
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>📝 使用者註冊</h1>
      <RegisterForm />
    </div>
  );
}
