<?php
$current = basename($_SERVER['SCRIPT_NAME']);
?>
<aside class="sidebar">
  <h3 style="font-size:14px;color:#999;margin-bottom:8px;">⚙️ 管理員後台</h3>
  <a href="<?= base_url('admin/index.php') ?>"
     class="<?= $current === 'index.php' ? 'active' : '' ?>">📊 總覽</a>
  <a href="<?= base_url('admin/announcements.php') ?>"
     class="<?= $current === 'announcements.php' ? 'active' : '' ?>">📢 公告管理</a>
  <a href="<?= base_url('admin/vendors.php') ?>"
     class="<?= $current === 'vendors.php' ? 'active' : '' ?>">🏪 商家審核</a>
  <a href="<?= base_url('admin/users.php') ?>"
     class="<?= $current === 'users.php' ? 'active' : '' ?>">👤 使用者管理</a>
  <hr style="margin:12px 0;border:none;border-top:1px solid #eee;">
  <a href="<?= base_url('admin/logout.php') ?>">🚪 登出</a>
</aside>
