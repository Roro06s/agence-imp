<?php
/**
 * ============================================
 * DÉCONNEXION
 * ============================================
 */

require_once __DIR__ . '/../classes/Auth.php';

$auth = new Auth();
$auth->logout();

// logout() redirige automatiquement vers login.php
?>