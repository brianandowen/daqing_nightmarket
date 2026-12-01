import Link from "next/link";
import { getCurrentAdmin, getCurrentUser, getCurrentVendor } from "@/lib/auth";
import { logoutAdminAction, logoutUserAction, logoutVendorAction } from "@/lib/actions/auth";

export default async function NavBar() {
  const user = await getCurrentUser();
  const vendor = !user ? await getCurrentVendor() : null;
  const admin = !user && !vendor ? await getCurrentAdmin() : null;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="logo">
          🏮 大慶夜市美食探索
        </Link>
        <ul className="nav-links">
          <li>
            <Link href="/">首頁</Link>
          </li>
          <li>
            <Link href="/stalls">攤位列表</Link>
          </li>
          <li>
            {/* Plain <a> (not <Link>): map.js/navigation.js bind DOM listeners once on
                page load, so the map needs a full reload every visit, not a soft nav. */}
            <a href="/map">🗺️ 夜市地圖</a>
          </li>

          {user ? (
            <>
              <li>
                <Link href="/favorites">我的收藏</Link>
              </li>
              <li>
                <Link href="/queue">我的排隊</Link>
              </li>
              <li>
                <span className="nav-user">👤 {user.userName}</span>
              </li>
              <li>
                <form action={logoutUserAction}>
                  <button type="submit" className="nav-logout-btn">
                    登出
                  </button>
                </form>
              </li>
            </>
          ) : vendor ? (
            <>
              <li>
                <Link href="/vendor/dashboard">🏪 商家後台</Link>
              </li>
              <li>
                <span className="nav-user">🏪 {vendor.vendorName}</span>
              </li>
              <li>
                <form action={logoutVendorAction}>
                  <button type="submit" className="nav-logout-btn">
                    登出
                  </button>
                </form>
              </li>
            </>
          ) : admin ? (
            <>
              <li>
                <Link href="/admin">⚙️ 管理員後台</Link>
              </li>
              <li>
                <span className="nav-user">⚙️ {admin.adminName}</span>
              </li>
              <li>
                <form action={logoutAdminAction}>
                  <button type="submit" className="nav-logout-btn">
                    登出
                  </button>
                </form>
              </li>
            </>
          ) : (
            <li>
              <Link href="/login">登入</Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
