<?php
/**
 * 商家後台側邊欄（在 vendor/ 下的頁面 include 用）
 * 使用方式：在 header 之後 echo 一個 <div class="layout-sidebar"> 包住兩塊
 */
$current = basename($_SERVER['SCRIPT_NAME']);
?>
<aside class="sidebar">
  <h3 style="font-size:14px;color:#999;margin-bottom:8px;">🏪 商家後台</h3>
  <a href="<?= base_url('vendor/dashboard.php') ?>"
     class="<?= $current === 'dashboard.php' ? 'active' : '' ?>">📊 儀表板</a>
  <a href="<?= base_url('vendor/stalls.php') ?>"
     class="<?= $current === 'stalls.php' || $current === 'stall_edit.php' ? 'active' : '' ?>">🏪 攤位管理</a>
  <a href="<?= base_url('vendor/products.php') ?>"
     class="<?= $current === 'products.php' || $current === 'product_edit.php' ? 'active' : '' ?>">🍱 商品管理</a>
  <a href="<?= base_url('vendor/comments.php') ?>"
     class="<?= $current === 'comments.php' ? 'active' : '' ?>">💬 評論回覆</a>
  <a href="<?= base_url('vendor/queue.php') ?>"
     class="<?= $current === 'queue.php' ? 'active' : '' ?>">🔔 叫號管理</a>
  <hr style="margin:12px 0;border:none;border-top:1px solid #eee;">
  <a href="<?= base_url('vendor/logout.php') ?>">🚪 登出</a>
</aside>
