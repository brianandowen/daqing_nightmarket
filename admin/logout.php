<?php
require_once __DIR__ . '/../includes/auth.php';

unset($_SESSION['admin_id']);
session_regenerate_id(true);
redirect(base_url('admin/login.php'));
