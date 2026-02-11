<?php
/**
 * ============================================
 * GESTION DES CONTACTS
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';
require_once __DIR__ . '/../classes/Contact.php';

// Vérifier l'authentification
$auth = new Auth();
$auth->requireLogin();
$user = $auth->getCurrentUser();

// Récupérer les filtres depuis l'URL
$filterStatut = $_GET['statut'] ?? '';
$filterService = $_GET['service'] ?? '';
$searchQuery = $_GET['search'] ?? '';

// Pagination
$limit = 20;
$page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
$offset = ($page - 1) * $limit;

// Construire les filtres
$filters = [];
if ($filterStatut) {
    $filters['statut'] = $filterStatut;
}
if ($filterService) {
    $filters['service'] = $filterService;
}

// Récupérer les contacts
$contact = new Contact();
$result = $contact->getAll($filters, $limit, $offset);
$contacts = $result['data'] ?? [];

// Si recherche, filtrer par nom/email
if ($searchQuery && !empty($contacts)) {
    $contacts = array_filter($contacts, function($c) use ($searchQuery) {
        return stripos($c['nom'], $searchQuery) !== false || 
               stripos($c['email'], $searchQuery) !== false;
    });
}

// Récupérer les stats pour les badges

$statsStatut = $contact->countByStatut();
$stats = $statsStatut['data'] ?? [];
$nouveaux = $statsStatut['data']['nouveau'] ?? 0;
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contacts - Panel Admin</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#D4AF37',
                        secondary: '#B26F12',
                    }
                }
            }
        }
    </script>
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
        select option {
  background-color: #0f0f0f; /* ton bg-dark */
  color: #f5f5f5; /* ton text-light */
}
    </style>
</head>
<body class="bg-gray-900 text-white">

    <div class="flex min-h-screen">
        
        <!-- Sidebar (même que dashboard) -->
        <aside class="w-64 bg-black border-r border-gray-800">
            <div class="p-6">
                     <div class="flex items-center mb-8 mr-5">
    <img src="/images/logo.png" alt="Logo Agence IMP" class="h-25 w-auto">
</div>
                
                <nav class="space-y-2">
                    <a href="index.php" class="flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <span>📊</span>
                        <span>Dashboard</span>
                    </a>
                    <a href="contacts.php" class="flex items-center space-x-3 px-4 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-medium">
                        <span>📧</span>
                        <span>Contacts</span>
                        <?php if ($nouveaux > 0): ?>
                            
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
                <h1 class="font-title text-3xl font-bold mb-2">Gestion des Contacts 📧</h1>
                <p class="text-gray-400">Tous les messages reçus depuis le formulaire</p>
            </div>

            <!-- Filtres et recherche -->
            <div class="bg-white/5 border border-gray-800 rounded-2xl p-6 mb-6">
                <form method="GET" action="" class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    
                    <!-- Recherche -->
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Recherche</label>
                        <input 
                            type="text" 
                            name="search" 
                            value="<?php echo htmlspecialchars($searchQuery); ?>"
                            placeholder="Nom ou email..."
                            class="w-full px-4 py-2 bg-white/10 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary"
                        >
                    </div>

                    <!-- Filtre statut -->
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Statut</label>
                        <select name="statut" class="w-full px-4 py-2 bg-white/10 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary">
                            <option value="">Tous</option>
                            <option value="nouveau" <?php echo $filterStatut === 'nouveau' ? 'selected' : ''; ?>>Nouveaux</option>
                            <option value="en_cours" <?php echo $filterStatut === 'en_cours' ? 'selected' : ''; ?>>En cours</option>
                            <option value="traite" <?php echo $filterStatut === 'traite' ? 'selected' : ''; ?>>Traités</option>
                            <option value="archive" <?php echo $filterStatut === 'archive' ? 'selected' : ''; ?>>Archivés</option>
                        </select>
                    </div>

                    <!-- Filtre service -->
                    <div>
                        <label class="block text-sm text-gray-400 mb-2">Service</label>
                        <select name="service" class="w-full px-4 py-2 bg-white/10 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary">
                            <option value="">Tous</option>
                            <option value="Audit & Stratégie" <?php echo $filterService === 'Audit & Stratégie' ? 'selected' : ''; ?>>Audit & Stratégie</option>
                            <option value="Création & Design" <?php echo $filterService === 'Création & Design' ? 'selected' : ''; ?>>Création & Design</option>
                            <option value="Développement" <?php echo $filterService === 'Développement' ? 'selected' : ''; ?>>Développement</option>
                            <option value="Intelligence Artificielle" <?php echo $filterService === 'Intelligence Artificielle' ? 'selected' : ''; ?>>Intelligence Artificielle</option>
                            <option value="SEO & SEA" <?php echo $filterService === 'SEO & SEA' ? 'selected' : ''; ?>>SEO & SEA</option>
                            <option value="Marketing Digital" <?php echo $filterService === 'Marketing Digital' ? 'selected' : ''; ?>>Marketing Digital</option>
                            <option value="Formation" <?php echo $filterService === 'Formation' ? 'selected' : ''; ?>>Formation</option>
                        </select>
                    </div>

                    <!-- Bouton filtrer -->
                    <div class="flex items-end">
                        <button type="submit" class="w-full px-6 py-2 bg-primary hover:bg-primary/80 text-dark font-bold rounded-lg transition-colors">
                            🔍 Filtrer
                        </button>
                    </div>

                </form>
            </div>

            <!-- Stats rapides -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div class="stat-card bg-primary/10 border border-primary/30 rounded-xl p-4" style="--card-glow: rgba(212, 175, 55, 0.55);">
                    <p class="text-sm text-gray-400 mb-1">Nouveaux</p>
                    <p class="text-2xl font-bold text-primary"><?php echo $stats['nouveau'] ?? 0; ?></p>
                </div>
                <div class="stat-card bg-orange-500/10 border border-orange-500/30 rounded-xl p-4" style="--card-glow: rgba(249, 115, 22, 0.55);">
                    <p class="text-sm text-gray-400 mb-1">En cours</p>
                    <p class="text-2xl font-bold text-orange-400"><?php echo $stats['en_cours'] ?? 0; ?></p>
                </div>
                <div class="stat-card bg-green-500/10 border border-green-500/30 rounded-xl p-4" style="--card-glow: rgba(34, 197, 94, 0.55);">
                    <p class="text-sm text-gray-400 mb-1">Traités</p>
                    <p class="text-2xl font-bold text-green-400"><?php echo $stats['traite'] ?? 0; ?></p>
                </div>
                <div class="stat-card bg-gray-500/10 border border-gray-500/30 rounded-xl p-4" style="--card-glow: rgba(255, 255, 255, 0.55);">
                    <p class="text-sm text-gray-400 mb-1">Total</p>
                    <p class="text-2xl font-bold"><?php echo array_sum($stats); ?></p>
                </div>
            </div>

            <!-- Tableau des contacts -->
            <div class="bg-white/5 border border-gray-800 rounded-2xl overflow-hidden">
                
                <?php if (!empty($contacts)): ?>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-white/5 border-b border-gray-800">
                                <tr>
                                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase">Date</th>
                                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase">Contact</th>
                                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase">Service</th>
                                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase">Statut</th>
                                    <th class="px-6 py-4 text-left text-xs font-medium text-gray-400 uppercase">Priorité</th>
                                    <th class="px-6 py-4 text-right text-xs font-medium text-gray-400 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-800">
                                <?php foreach ($contacts as $c): ?>
                                    <tr class="hover:bg-white/5 transition-colors">
                                        <!-- Date -->
                                        <td class="px-6 py-4 whitespace-nowrap text-sm">
                                            <?php echo date('d/m/Y', strtotime($c['date_creation'])); ?>
                                            <br>
                                            <span class="text-xs text-gray-500"><?php echo date('H:i', strtotime($c['date_creation'])); ?></span>
                                        </td>
                                        
                                        <!-- Contact -->
                                        <td class="px-6 py-4">
                                            <p class="font-medium"><?php echo htmlspecialchars($c['nom']); ?></p>
                                            <p class="text-sm text-gray-400"><?php echo htmlspecialchars($c['email']); ?></p>
                                            <?php if ($c['telephone']): ?>
                                                <p class="text-xs text-gray-500"><?php echo htmlspecialchars($c['telephone']); ?></p>
                                            <?php endif; ?>
                                        </td>
                                        
                                        <!-- Service -->
                                        <td class="px-6 py-4">
                                           <span class="text-sm"><?php echo html_entity_decode($c['service_demande'], ENT_QUOTES, 'UTF-8'); ?></span>
                                        </td>
                                        
                                        <!-- Statut -->
                                        <td class="px-6 py-4">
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
                                            $colorClass = $statutColors[$c['statut']] ?? 'bg-gray-500/20 text-gray-400';
                                            $label = $statutLabels[$c['statut']] ?? $c['statut'];
                                            ?>
                                            <span class="px-3 py-1 rounded-full text-xs font-medium border <?php echo $colorClass; ?>">
                                                <?php echo $label; ?>
                                            </span>
                                        </td>
                                        
                                        <!-- Priorité -->
                                        <td class="px-6 py-4">
                                            <?php
                                            $prioriteColors = [
                                                'haute' => 'text-red-400',
                                                'normale' => 'text-blue-400',
                                                'basse' => 'text-gray-500',
                                            ];
                                            $colorClass = $prioriteColors[$c['priorite']] ?? 'text-gray-500';
                                            ?>
                                            <span class="text-sm <?php echo $colorClass; ?>">
                                                <?php echo ucfirst($c['priorite']); ?>
                                            </span>
                                        </td>
                                        
                                        <!-- Actions -->
                                        <td class="px-6 py-4 text-right">
                                            <a href="contact-detail.php?id=<?php echo $c['id']; ?>" class="inline-block px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm font-medium transition-colors">
                                                Voir détail →
                                            </a>
                                        </td>
                                    </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                <?php else: ?>
                    <div class="text-center py-16">
                        <span class="text-6xl mb-4 block">📭</span>
                        <p class="text-xl text-gray-400 mb-2">Aucun contact trouvé</p>
                        <p class="text-sm text-gray-500">Essayez de modifier les filtres</p>
                    </div>
                <?php endif; ?>

            </div>

        </main>

    </div>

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

                // La lueur RESTE en place quand la souris quitte la carte
                // (on ne réinitialise plus à 50%, 50%)
            });
        });
    </script>


</body>
</html>