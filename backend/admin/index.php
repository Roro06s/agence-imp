<?php
/**
 * ============================================
 * DASHBOARD ADMIN - Page principale
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';
require_once __DIR__ . '/../classes/Contact.php';

// Vérifier l'authentification
$auth = new Auth();
$auth->requireLogin();

// Récupérer l'utilisateur connecté
$user = $auth->getCurrentUser();

// Récupérer les statistiques
$contact = new Contact();
$statsStatut = $contact->countByStatut();

// Récupérer les contacts récents
$recentContacts = $contact->getAll([], 5, 0);

// Calculer les stats
$totalContacts = array_sum($statsStatut['data'] ?? []);
$nouveaux = $statsStatut['data']['nouveau'] ?? 0;
$enCours = $statsStatut['data']['en_cours'] ?? 0;
$traites = $statsStatut['data']['traite'] ?? 0;
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Panel Admin</title>
    
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    
    <!-- Configuration Tailwind -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#D4AF37',
                        secondary: '#B26F12',
                        dark: '#000000',
                    }
                }
            }
        }
    </script>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
        body { font-family: 'Montserrat', sans-serif; }
        .font-title { font-family: 'Cinzel', serif; }

        /* Magic Bento Effect - Lueur visible à l'intérieur */
        .stat-card {
            position: relative;
            overflow: hidden;
            --glow-x: 50%;
            --glow-y: 50%;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .stat-card:hover {
            transform: translateY(-5px);
        }

        /* Lueur intérieure visible */
        .stat-card::before {
            content: '';
            position: absolute;
            inset: 0;
            background: radial-gradient(
                600px circle at var(--glow-x) var(--glow-y),
                var(--card-glow) 0%,
                transparent 50%
            );
            border-radius: inherit;
            pointer-events: none;
            opacity: 0.4;
            z-index: 0;
        }

        /* Border glow qui suit la souris */
        .stat-card::after {
            content: '';
            position: absolute;
            inset: 0;
            padding: 2px;
            background: radial-gradient(
                200px circle at var(--glow-x) var(--glow-y),
                var(--card-glow) 0%,
                transparent 60%
            );
            border-radius: inherit;
            mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            mask-composite: exclude;
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            pointer-events: none;
            opacity: 1;
            z-index: 1;
        }

        /* S'assurer que le contenu reste au-dessus */
        .stat-card > * {
            position: relative;
            z-index: 2;
        }
    </style>
</head>
<body class="bg-gray-900 text-white">

    <!-- Sidebar -->
    <div class="flex min-h-screen">
        
        <!-- Menu latéral -->
        <aside class="w-64 bg-black border-r border-gray-800">
            <div class="p-6">
                <!-- Logo -->
                <div class="flex items-center mb-8 mr-5">
                    <img src="/images/logo.png" alt="Logo Agence IMP" class="h-25 w-auto">
                </div>
                <!-- Navigation -->
                <nav class="space-y-2">
                    <a href="index.php" class="flex items-center space-x-3 px-4 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-medium">
                        <span>📊</span>
                        <span>Dashboard</span>
                    </a>
                    <a href="contacts.php" class="flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <span>📧</span>
                        <span>Contacts</span>
                        <?php if ($nouveaux > 0): ?>
                            <span class="ml-auto bg-primary text-dark text-xs font-bold px-2 py-1 rounded-full"><?php echo $nouveaux; ?></span>
                        <?php endif; ?>
                    </a>
                    <a href="services.php" class="flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <span>⚙️</span>
                        <span>Services</span>
                    </a>
                    <a href="stats.php" class="flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <span>📈</span>
                        <span>Statistiques</span>
                    </a>
                </nav>
                
                <!-- User info + Logout -->
                <div class="mt-8 pt-8 border-t border-gray-800">
                    <div class="flex items-center space-x-3 mb-4">
                        <div class="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                            <span class="text-primary font-bold">
                                <?php echo strtoupper(substr($user['prenom'], 0, 1)); ?>
                            </span>
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-medium"><?php echo htmlspecialchars($user['prenom']); ?></p>
                            <p class="text-xs text-gray-500"><?php echo htmlspecialchars($user['role']); ?></p>
                        </div>
                    </div>
                    <a href="logout.php" class="flex items-center space-x-3 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 hover:bg-red-500/20 transition-colors">
                        <span>🚪</span>
                        <span>Déconnexion</span>
                    </a>
                </div>
            </div>
        </aside>

        <!-- Contenu principal -->
        <main class="flex-1 p-8">
            
            <!-- Header -->
            <div class="mb-8">
                <h1 class="font-title text-3xl font-bold mb-2">
                    Bienvenue, <?php echo htmlspecialchars($user['prenom']); ?> 👋
                </h1>
                <p class="text-gray-400">Voici un aperçu de votre agence</p>
            </div>

            <!-- Cartes de stats avec Magic Bento Effect -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                
                <!-- Total contacts - BLEU -->
                <div class="stat-card bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-6" style="--card-glow: rgba(59, 130, 246, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <div class="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                            <span class="text-2xl">📊</span>
                        </div>
                        <span class="text-blue-400 text-sm font-medium">Total</span>
                    </div>
                    <h3 class="text-3xl font-bold mb-1"><?php echo $totalContacts; ?></h3>
                    <p class="text-gray-400 text-sm">Contacts reçus</p>
                </div>

                <!-- Nouveaux - OR -->
                <div class="stat-card bg-gradient-to-br from-primary/20 to-secondary/10 border border-primary/30 rounded-2xl p-6" style="--card-glow: rgba(212, 175, 55, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <div class="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                            <span class="text-2xl">✨</span>
                        </div>
                        <span class="text-primary text-sm font-medium">Nouveaux</span>
                    </div>
                    <h3 class="text-3xl font-bold mb-1"><?php echo $nouveaux; ?></h3>
                    <p class="text-gray-400 text-sm">À traiter</p>
                </div>

                <!-- En cours - ORANGE -->
                <div class="stat-card bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/30 rounded-2xl p-6" style="--card-glow: rgba(249, 115, 22, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <div class="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
                            <span class="text-2xl">⏳</span>
                        </div>
                        <span class="text-orange-400 text-sm font-medium">En cours</span>
                    </div>
                    <h3 class="text-3xl font-bold mb-1"><?php echo $enCours; ?></h3>
                    <p class="text-gray-400 text-sm">En traitement</p>
                </div>

                <!-- Traités - VERT -->
                <div class="stat-card bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/30 rounded-2xl p-6" style="--card-glow: rgba(34, 197, 94, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <div class="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                            <span class="text-2xl">✅</span>
                        </div>
                        <span class="text-green-400 text-sm font-medium">Traités</span>
                    </div>
                    <h3 class="text-3xl font-bold mb-1"><?php echo $traites; ?></h3>
                    <p class="text-gray-400 text-sm">Complétés</p>
                </div>

            </div>

            <!-- Contacts récents -->
            <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                <div class="flex items-center justify-between mb-6">
                    <h2 class="font-title text-2xl font-bold">Contacts récents</h2>
                    <a href="contacts.php" class="text-primary hover:text-primary/80 text-sm font-medium transition-colors">
                        Voir tous →
                    </a>
                </div>

                <?php if (!empty($recentContacts['data'])): ?>
                    <div class="space-y-4">
                        <?php foreach ($recentContacts['data'] as $contact): ?>
                            <div class="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors" id="contact-<?php echo $contact['id']; ?>">
                                <div class="flex-1">
                                    <h3 class="font-medium mb-1"><?php echo htmlspecialchars($contact['nom']); ?></h3>
                                    <p class="text-sm text-gray-400"><?php echo htmlspecialchars($contact['email']); ?></p>
                                    <p class="text-xs text-gray-500 mt-1">
                                       Service : <?php echo html_entity_decode($contact['service_demande'], ENT_QUOTES, 'UTF-8'); ?>
                                    </p>
                                </div>
                                <div class="flex items-center space-x-4">
                                    <!-- Badge statut -->
                                    <?php
                                    $statutColors = [
                                        'nouveau' => 'bg-primary/20 text-primary border-primary/30',
                                        'en_cours' => 'bg-orange-500/20 text-orange-400 border-orange-500/30',
                                        'traite' => 'bg-green-500/20 text-green-400 border-green-500/30',
                                        'archive' => 'bg-gray-500/20 text-gray-400 border-gray-500/30',
                                    ];
                                    $statutLabels = [
                                        'nouveau' => 'Nouveau',
                                        'en_cours' => 'En cours',
                                        'traite' => 'Traité',
                                        'archive' => 'Archivé',
                                    ];
                                    $colorClass = $statutColors[$contact['statut']] ?? 'bg-gray-500/20 text-gray-400';
                                    $label = $statutLabels[$contact['statut']] ?? $contact['statut'];
                                    ?>
                                    <span class="px-3 py-1 rounded-full text-xs font-medium border <?php echo $colorClass; ?>">
                                        <?php echo $label; ?>
                                    </span>
                                    
                                    <!-- Date -->
                                    <span class="text-sm text-gray-500">
                                        <?php echo date('d/m/Y', strtotime($contact['date_creation'])); ?>
                                    </span>
                                    
                                    <!-- Bouton détail -->
                                    <a href="contact-detail.php?id=<?php echo $contact['id']; ?>" class="px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm font-medium transition-colors">
                                        Voir
                                    </a>

                                    <!-- ✅ Bouton supprimer (seulement si traité) -->
                                    <?php if ($contact['statut'] === 'traite'): ?>
                                        <button 
                                            onclick="deleteContact(<?php echo $contact['id']; ?>, '<?php echo htmlspecialchars(addslashes($contact['nom'])); ?>')"
                                            class="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm font-medium transition-colors"
                                            title="Supprimer ce contact"
                                        >
                                            🗑️
                                        </button>
                                    <?php endif; ?>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php else: ?>
                    <div class="text-center py-12">
                        <span class="text-6xl mb-4 block">📭</span>
                        <p class="text-gray-400">Aucun contact pour le moment</p>
                    </div>
                <?php endif; ?>
            </div>

        </main>

    </div>

    <!-- JavaScript pour l'effet Magic Bento -->
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.stat-card');

            cards.forEach(card => {
                // La position de la lueur persiste après le passage de la souris
                card.addEventListener('mousemove', function(e) {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const relativeX = (x / rect.width) * 100;
                    const relativeY = (y / rect.height) * 100;
                    
                    // Met à jour la position de la lueur
                    card.style.setProperty('--glow-x', relativeX + '%');
                    card.style.setProperty('--glow-y', relativeY + '%');
                });
            });
        });

        // ✅ FONCTION DE SUPPRESSION
        function deleteContact(id, nom) {
            if (!confirm(`Êtes-vous sûr de vouloir supprimer le contact de ${nom} ?\n\nCette action est irréversible.`)) {
                return;
            }

            // Afficher un loader
            const contactDiv = document.getElementById(`contact-${id}`);
            const originalContent = contactDiv.innerHTML;
            contactDiv.innerHTML = '<div class="p-4 text-center text-gray-400">Suppression en cours...</div>';

            // Envoyer la requête de suppression
            fetch('delete-contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id: id })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Animation de suppression
                    contactDiv.style.transition = 'all 0.3s ease';
                    contactDiv.style.opacity = '0';
                    contactDiv.style.transform = 'translateX(-50px)';
                    
                    setTimeout(() => {
                        contactDiv.remove();
                        
                        // Vérifier s'il reste des contacts
                        const remainingContacts = document.querySelectorAll('[id^="contact-"]');
                        if (remainingContacts.length === 0) {
                            location.reload(); // Recharger pour afficher "Aucun contact"
                        }
                    }, 300);
                } else {
                    // Restaurer le contenu en cas d'erreur
                    contactDiv.innerHTML = originalContent;
                    alert('Erreur : ' + data.message);
                }
            })
            .catch(error => {
                // Restaurer le contenu en cas d'erreur
                contactDiv.innerHTML = originalContent;
                alert('Erreur de connexion. Veuillez réessayer.');
                console.error('Erreur:', error);
            });
        }
    </script>

</body>
</html>