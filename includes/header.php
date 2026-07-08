<?php
require_once __DIR__ . '/auth.php';
$page_title = $page_title ?? '大慶夜市美食探索';
?>
<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= e($page_title) ?> | 大慶夜市美食探索</title>
  <link rel="stylesheet" href="<?= base_url('assets/style.css') ?>">
</head>
<body>
<nav class="navbar">
  <div class="navbar-inner">
    <a href="<?= base_url('index.php') ?>" class="logo">🏮 大慶夜市美食探索</a>
    <ul class="nav-links">
      <li><a href="<?= base_url('index.php') ?>">首頁</a></li>
      <li><a href="<?= base_url('stalls.php') ?>">攤位列表</a></li>
      <li><a href="<?= base_url('map.php') ?>">🗺️ 夜市地圖</a></li>

      <?php if (current_user()): ?>
        <!-- 一般使用者已登入 -->
        <li><a href="<?= base_url('favorites.php') ?>">我的收藏</a></li>
        <li><a href="<?= base_url('my_queue.php') ?>">我的排隊</a></li>
        <li><span class="nav-user">👤 <?= e(current_user()['userName']) ?></span></li>
        <li><a href="<?= base_url('logout.php') ?>">登出</a></li>

      <?php elseif (current_vendor()): ?>
        <!-- 商家已登入 -->
        <li><a href="<?= base_url('vendor/dashboard.php') ?>">🏪 商家後台</a></li>
        <li><span class="nav-user">🏪 <?= e(current_vendor()['svendorName']) ?></span></li>
        <li><a href="<?= base_url('vendor/logout.php') ?>">登出</a></li>

      <?php elseif (current_admin()): ?>
        <!-- 管理員已登入 -->
        <li><a href="<?= base_url('admin/index.php') ?>">⚙️ 管理員後台</a></li>
        <li><span class="nav-user">⚙️ <?= e(current_admin()['adminName']) ?></span></li>
        <li><a href="<?= base_url('admin/logout.php') ?>">登出</a></li>

<?php else: ?>
  <!-- 未登入 -->
  <li><a href="<?= base_url('login.php') ?>">登入</a></li>
<?php endif; ?>
    </ul>
  </div>
</nav>
<main class="main">