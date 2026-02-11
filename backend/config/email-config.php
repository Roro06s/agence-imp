<?php
// Configuration pour l'envoi d'emails avec PHPMailer

// ⚠️ IMPORTANT : Remplace ces informations par les tiennes !

define('SMTP_HOST', 'smtp.gmail.com');           // Serveur SMTP (Gmail par défaut)
define('SMTP_PORT', 587);                        // Port SMTP
define('SMTP_USERNAME', 'formationsimperial@gmail.com');  // ← TON EMAIL GMAIL ICI
define('SMTP_PASSWORD', 'iyxdxwsdofutlngq'); // ← TON MOT DE PASSE D'APPLICATION ICI
define('SMTP_FROM_EMAIL', 'formationsimperial@gmail.com'); // ← TON EMAIL GMAIL ICI
define('SMTP_FROM_NAME', 'Agence IMP - Formations');

// Si tu n'utilises pas Gmail, change ces paramètres selon ton fournisseur
// Exemple pour OVH : smtp.mail.ovh.net
// Exemple pour Outlook : smtp-mail.outlook.com

?>