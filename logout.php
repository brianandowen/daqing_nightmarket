<?php
require_once __DIR__ . '/includes/auth.php';

unset($_SESSION['user_id']);
session_regenerate_id(true);
redirect(base_url('index.php'));
