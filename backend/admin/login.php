<?php
/**
 * ============================================
 * PAGE DE CONNEXION ADMIN
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';

$auth = new Auth();

// Si déjà connecté, rediriger vers le dashboard
if ($auth->isLoggedIn()) {
    header('Location: index.php');
    exit;
}

// Variables pour les messages
$error = '';
$success = '';

// Traitement du formulaire de connexion
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';
    
    if (!empty($username) && !empty($password)) {
        $result = $auth->login($username, $password);
        
        if ($result['success']) {
            // Connexion réussie
            header('Location: index.php');
            exit;
        } else {
            $error = $result['message'];
        }
    } else {
        $error = 'Veuillez remplir tous les champs';
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Connexion - Panel Admin</title>
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Configuration Tailwind personnalisée -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#D4AF37',
                        secondary: '#B26F12',
                        dark: '#000000',
                    },
                    fontFamily: {
                        title: ['Cinzel', 'serif'],
                        body: ['Montserrat', 'sans-serif'],
                    }
                }
            }
        }
    </script>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
        body {
            font-family: 'Montserrat', sans-serif;
        }
        .bg-gradient-luxury {
            background: linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%);
        }
    </style>
</head>
<body class="bg-gradient-luxury min-h-screen flex items-center justify-center p-4">
    
    <!-- Container principal -->
    <div class="w-full max-w-md">
        
        <!-- Logo / En-tête -->
        <div class="text-center mb-8">
            <div class="inline-flex items-center space-x-2 mb-4">
                
                <span class="font-title text-3xl font-bold text-white">
                    Agence <span class="text-primary">IMPERIAL</span>
                </span>
            </div>
            <h1 class="font-title text-2xl text-white mb-2">Panel Administrateur</h1>
            <p class="text-gray-400 text-sm">Connectez-vous pour accéder au dashboard</p>
        </div>
        
        <!-- Carte de connexion -->
        <div class="bg-white/5 backdrop-blur-lg rounded-2xl shadow-2xl border border-primary/20 p-8">
            
            <!-- Messages d'erreur/succès -->
            <?php if ($error): ?>
                <div class="mb-6 bg-red-500/20 border border-red-500/50 rounded-xl p-4">
                    <p class="text-red-400 text-sm font-medium">❌ <?php echo htmlspecialchars($error); ?></p>
                </div>
            <?php endif; ?>
            
            <?php if ($success): ?>
                <div class="mb-6 bg-primary/20 border border-primary/50 rounded-xl p-4">
                    <p class="text-primary text-sm font-medium">✅ <?php echo htmlspecialchars($success); ?></p>
                </div>
            <?php endif; ?>
            
            <!-- Formulaire de connexion -->
            <form method="POST" action="" class="space-y-6">
                
                <!-- Username -->
                <div>
                    <label for="username" class="block text-sm font-medium text-gray-300 mb-2">
                        Identifiant
                    </label>
                    <input 
                        type="text" 
                        id="username" 
                        name="username" 
                        required
                        autofocus
                        class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                        placeholder="admin"
                    >
                </div>
                
                <!-- Password -->
                <div>
                    <label for="password" class="block text-sm font-medium text-gray-300 mb-2">
                        Mot de passe
                    </label>
                    <input 
                        type="password" 
                        id="password" 
                        name="password" 
                        required
                        class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                        placeholder="••••••••"
                    >
                </div>
                
                <!-- Remember me (optionnel) -->
                <div class="flex items-center justify-between">
                    <label class="flex items-center">
                        <input type="checkbox" name="remember" class="rounded border-gray-600 text-primary focus:ring-primary">
                        <span class="ml-2 text-sm text-gray-400">Se souvenir de moi</span>
                    </label>
                    <a href="#" class="text-sm text-primary hover:text-primary/80 transition-colors">
                        Mot de passe oublié ?
                    </a>
                </div>
                
                <!-- Bouton Submit -->
                <button 
                    type="submit"
                    class="w-full bg-gradient-to-r from-primary to-secondary text-dark font-bold py-3 rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105"
                >
                    🔐 Se connecter
                </button>
                
            </form>
            
            <!-- Info de test -->
            <div class="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
                <p class="text-blue-400 text-xs text-center">
                    <strong>Compte de test :</strong><br>
                    Identifiant : <code class="bg-white/10 px-2 py-1 rounded">admin</code><br>
                    Mot de passe : <code class="bg-white/10 px-2 py-1 rounded">Admin2025!</code>
                </p>
            </div>
            
        </div>
        
        <!-- Footer -->
        <div class="text-center mt-6">
            <p class="text-gray-500 text-sm">
                © <?php echo date('Y'); ?> Agence IMP - Tous droits réservés
            </p>
        </div>
        
    </div>
    
</body>
</html>