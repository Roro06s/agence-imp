<?php
/**
 * ============================================
 * GESTION DES SERVICES - Panel Admin
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';
require_once __DIR__ . '/../classes/Service.php';

// Vérifier l'authentification
$auth = new Auth();
$auth->requireLogin();
$user = $auth->getCurrentUser();

// Instance de la classe Service
$serviceClass = new Service();

// Gestion des actions CRUD
$message = '';
$messageType = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';
    
    switch ($action) {
        case 'create':
        case 'update':
            $data = [
                'nom' => $_POST['nom'] ?? '',
                'slug' => $_POST['slug'] ?? '',
                'description_courte' => $_POST['description_courte'] ?? '',
                'description_longue' => $_POST['description_longue'] ?? '',
                'icone' => $_POST['icone'] ?? null,
                'prix_min' => !empty($_POST['prix_min']) ? floatval($_POST['prix_min']) : null,
                'prix_max' => !empty($_POST['prix_max']) ? floatval($_POST['prix_max']) : null,
                'actif' => isset($_POST['actif']) ? 1 : 0,
                'ordre_affichage' => intval($_POST['ordre_affichage'] ?? 0),
                'meta_title' => $_POST['meta_title'] ?? null,
                'meta_description' => $_POST['meta_description'] ?? null,
            ];
            
            if ($action === 'create') {
                $result = $serviceClass->create($data);
                $message = $result['success'] ? 'Service créé avec succès !' : $result['message'];
                $messageType = $result['success'] ? 'success' : 'error';
            } else {
                $id = intval($_POST['id']);
                $result = $serviceClass->update($id, $data);
                $message = $result['success'] ? 'Service mis à jour avec succès !' : $result['message'];
                $messageType = $result['success'] ? 'success' : 'error';
            }
            break;
            
        case 'delete':
            $id = intval($_POST['id']);
            $result = $serviceClass->delete($id);
            $message = $result['success'] ? 'Service supprimé avec succès !' : $result['message'];
            $messageType = $result['success'] ? 'success' : 'error';
            break;
            
        case 'toggle_actif':
            $id = intval($_POST['id']);
            $actif = intval($_POST['actif']);
            $result = $serviceClass->update($id, ['actif' => $actif]);
            $message = $result['success'] ? 'Statut mis à jour !' : $result['message'];
            $messageType = $result['success'] ? 'success' : 'error';
            break;
    }
}

// Récupérer tous les services
$services = $serviceClass->getAll(['ordre_affichage' => 'ASC']);
$servicesData = $services['data'] ?? [];

// Icônes disponibles
$iconesDisponibles = [
    'chart-line' => '📈',
    'palette' => '🎨',
    'code' => '💻',
    'brain' => '🧠',
    'search' => '🔍',
    'megaphone' => '📢',
    'graduation-cap' => '🎓',
    'star' => '⭐',
    'rocket' => '🚀',
    'shield' => '🛡️',
    'lightbulb' => '💡',
    'users' => '👥',
];
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gestion des Services - Panel Admin</title>
    
    <script src="https://cdn.tailwindcss.com"></script>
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
    
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
        body { font-family: 'Montserrat', sans-serif; }
        .font-title { font-family: 'Cinzel', serif; }
        
        /* Animation pour les modals */
        .modal {
            display: none;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        .modal.active {
            display: flex;
            opacity: 1;
        }
        
        /* Animation pour les messages */
        @keyframes slideDown {
            from {
                transform: translateY(-100%);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        .alert-animate {
            animation: slideDown 0.3s ease;
        }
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

    <div class="flex min-h-screen">
        
        <!-- Sidebar -->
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
                    <a href="contacts.php" class="flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <span>📧</span>
                        <span>Contacts</span>
                    </a>
                    <a href="services.php" class="flex items-center space-x-3 px-4 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-medium">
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
                <div class="flex items-center justify-between">
                    <div>
                        <h1 class="font-title text-3xl font-bold mb-2">Gestion des Services ⚙️</h1>
                        <p class="text-gray-400">Créez et gérez les services proposés par l'agence</p>
                    </div>
                    <button onclick="openModal('createModal')" class="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-dark font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:scale-105">
                        ➕ Nouveau Service
                    </button>
                </div>
            </div>

            <!-- Message de feedback -->
            <?php if ($message): ?>
                <div class="alert-animate mb-6 p-4 rounded-xl border <?php echo $messageType === 'success' ? 'bg-green-500/20 border-green-500/50 text-green-400' : 'bg-red-500/20 border-red-500/50 text-red-400'; ?>">
                    <?php echo htmlspecialchars($message); ?>
                </div>
            <?php endif; ?>

            <!-- Stats rapides -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div class="stat-card bg-white/5 border border-gray-800 rounded-2xl p-6" style="--card-glow: rgba(255, 255, 255, 0.55);">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-gray-400">Total Services</span>
                        <span class="text-3xl">🎯</span>
                    </div>
                    <h3 class="text-3xl font-bold"><?php echo count($servicesData); ?></h3>
                </div>
                
                <div class="stat-card bg-white/5 border border-gray-800 rounded-2xl p-6" style="--card-glow: rgba(255, 255, 255, 0.55);">
                    <div class="flex items-center justify-between mb-2" >
                        <span class="text-gray-400">Actifs</span>
                        <span class="text-3xl">✅</span>
                    </div>
                    <h3 class="text-3xl font-bold text-green-400">
                        <?php echo count(array_filter($servicesData, fn($s) => $s['actif'])); ?>
                    </h3>
                </div>
                
                <div class="stat-card bg-white/5 border border-gray-800 rounded-2xl p-6" style="--card-glow: rgba(255, 255, 255, 0.55);">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-gray-400">Inactifs</span>
                        <span class="text-3xl">⏸️</span>
                    </div>
                    <h3 class="text-3xl font-bold text-orange-400">
                        <?php echo count(array_filter($servicesData, fn($s) => !$s['actif'])); ?>
                    </h3>
                </div>
                
                <div class="stat-card bg-white/5 border border-gray-800 rounded-2xl p-6" style="--card-glow: rgba(255, 255, 255, 0.55);">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-gray-400">Avec Tarif</span>
                        <span class="text-3xl">💰</span>
                    </div>
                    <h3 class="text-3xl font-bold text-primary">
                        <?php echo count(array_filter($servicesData, fn($s) => $s['prix_min'] !== null)); ?>
                    </h3>
                </div>
            </div>

            <!-- Liste des services -->
            <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                <h2 class="font-title text-2xl font-bold mb-6">Tous les Services</h2>
                
                <?php if (empty($servicesData)): ?>
                    <div class="text-center py-12">
                        <span class="text-6xl mb-4 block">📦</span>
                        <p class="text-gray-400 mb-4">Aucun service disponible</p>
                        <button onclick="openModal('createModal')" class="px-6 py-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors">
                            Créer le premier service
                        </button>
                    </div>
                <?php else: ?>
                    <div class="space-y-4">
                        <?php foreach ($servicesData as $service): ?>
                            <div class="flex items-center justify-between p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-all border border-transparent hover:border-primary/30">
                                <div class="flex items-center space-x-4 flex-1">
                                    <!-- Icône -->
                                    <div class="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-2xl">
                                        <?php echo $iconesDisponibles[$service['icone']] ?? '⭐'; ?>
                                    </div>
                                    
                                    <!-- Infos -->
                                    <div class="flex-1">
                                        <div class="flex items-center space-x-3 mb-1">
                                            <h3 class="font-bold text-lg"><?php echo htmlspecialchars($service['nom']); ?></h3>
                                            <?php if ($service['actif']): ?>
                                                <span class="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">ACTIF</span>
                                            <?php else: ?>
                                                <span class="px-2 py-1 bg-gray-500/20 text-gray-400 text-xs font-bold rounded-full">INACTIF</span>
                                            <?php endif; ?>
                                        </div>
                                        <p class="text-sm text-gray-400 mb-2"><?php echo htmlspecialchars($service['description_courte']); ?></p>
                                        <div class="flex items-center space-x-4 text-xs text-gray-500">
                                            <span>🏷️ <?php echo htmlspecialchars($service['slug']); ?></span>
                                            <?php if ($service['prix_min']): ?>
                                                <span>💰 <?php echo number_format($service['prix_min'], 0, ',', ' '); ?>€ - <?php echo number_format($service['prix_max'], 0, ',', ' '); ?>€</span>
                                            <?php endif; ?>
                                            <span>📊 Ordre: <?php echo $service['ordre_affichage']; ?></span>
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Actions -->
                                <div class="flex items-center space-x-3">
                                    <!-- Toggle Actif/Inactif -->
                                    <form method="POST" class="inline">
                                        <input type="hidden" name="action" value="toggle_actif">
                                        <input type="hidden" name="id" value="<?php echo $service['id']; ?>">
                                        <input type="hidden" name="actif" value="<?php echo $service['actif'] ? 0 : 1; ?>">
                                        <button type="submit" class="px-3 py-2 <?php echo $service['actif'] ? 'bg-gray-500/20 hover:bg-gray-500/30 text-gray-400' : 'bg-green-500/20 hover:bg-green-500/30 text-green-400'; ?> rounded-lg text-sm transition-colors">
                                            <?php echo $service['actif'] ? '⏸️ Désactiver' : '▶️ Activer'; ?>
                                        </button>
                                    </form>
                                    
                                    <!-- Modifier -->
                                    <button onclick='openEditModal(<?php echo json_encode($service); ?>)' class="px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg text-sm transition-colors">
                                        ✏️ Modifier
                                    </button>
                                    
                                    <!-- Supprimer -->
                                    <button onclick="confirmDelete(<?php echo $service['id']; ?>, '<?php echo htmlspecialchars($service['nom'], ENT_QUOTES); ?>')" class="px-3 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm transition-colors">
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php endif; ?>
            </div>

        </main>

    </div>

    <!-- Modal Création -->
    <div id="createModal" class="modal fixed inset-0 bg-black/80 backdrop-blur-sm items-center justify-center z-50 p-4">
        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between mb-6">
                <h2 class="font-title text-2xl font-bold">➕ Nouveau Service</h2>
                <button onclick="closeModal('createModal')" class="text-gray-400 hover:text-white text-2xl">&times;</button>
            </div>
            
            <form method="POST" class="space-y-6">
                <input type="hidden" name="action" value="create">
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <!-- Nom -->
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Nom du service *</label>
                        <input type="text" name="nom" required class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                    
                    <!-- Slug -->
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Slug (URL) *</label>
                        <input type="text" name="slug" required class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="ex: seo-sea">
                    </div>
                    
                    <!-- Icône -->
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Icône</label>
                        <select name="icone" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                            <option value="">Sans icône</option>
                            <?php foreach ($iconesDisponibles as $key => $emoji): ?>
                                <option value="<?php echo $key; ?>"><?php echo $emoji; ?> <?php echo $key; ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    
                    <!-- Ordre d'affichage -->
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Ordre d'affichage</label>
                        <input type="number" name="ordre_affichage" value="0" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                    
                    <!-- Prix min -->
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Prix minimum (€)</label>
                        <input type="number" step="0.01" name="prix_min" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="1000">
                    </div>
                    
                    <!-- Prix max -->
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Prix maximum (€)</label>
                        <input type="number" step="0.01" name="prix_max" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="5000">
                    </div>
                </div>
                
                <!-- Description courte -->
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Description courte *</label>
                    <textarea name="description_courte" rows="2" required class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="Description brève pour les cards..."></textarea>
                </div>
                
                <!-- Description longue -->
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Description détaillée</label>
                    <textarea name="description_longue" rows="4" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="Description complète pour la page du service..."></textarea>
                </div>
                
                <!-- Meta Title -->
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Meta Title (SEO)</label>
                    <input type="text" name="meta_title" maxlength="70" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="Max 70 caractères">
                </div>
                
                <!-- Meta Description -->
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Meta Description (SEO)</label>
                    <textarea name="meta_description" rows="2" maxlength="160" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors" placeholder="Max 160 caractères"></textarea>
                </div>
                
                <!-- Actif -->
                <div class="flex items-center space-x-3">
                    <input type="checkbox" name="actif" id="actif_create" checked class="w-5 h-5 rounded border-gray-600 text-primary focus:ring-primary">
                    <label for="actif_create" class="text-sm text-gray-300">Service actif (visible sur le site)</label>
                </div>
                
                <!-- Boutons -->
                <div class="flex items-center justify-end space-x-4 pt-6 border-t border-gray-800">
                    <button type="button" onclick="closeModal('createModal')" class="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                        Annuler
                    </button>
                    <button type="submit" class="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-dark font-bold rounded-xl hover:shadow-lg transition-all">
                        ✅ Créer le service
                    </button>
                </div>
            </form>
        </div>
    </div>

    <!-- Modal Édition -->
    <div id="editModal" class="modal fixed inset-0 bg-black/80 backdrop-blur-sm items-center justify-center z-50 p-4">
        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="flex items-center justify-between mb-6">
                <h2 class="font-title text-2xl font-bold">✏️ Modifier le Service</h2>
                <button onclick="closeModal('editModal')" class="text-gray-400 hover:text-white text-2xl">&times;</button>
            </div>
            
            <form method="POST" id="editForm" class="space-y-6">
                <!-- Le formulaire sera rempli dynamiquement par JavaScript -->
            </form>
        </div>
    </div>

    <!-- Form de suppression caché -->
    <form id="deleteForm" method="POST" style="display: none;">
        <input type="hidden" name="action" value="delete">
        <input type="hidden" name="id" id="deleteId">
    </form>

    <script>
        // Gestion des modals
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        
        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // Ouvrir le modal d'édition avec les données
        function openEditModal(service) {
            const icones = <?php echo json_encode($iconesDisponibles); ?>;
            
            const form = document.getElementById('editForm');
            form.innerHTML = `
                <input type="hidden" name="action" value="update">
                <input type="hidden" name="id" value="${service.id}">
                
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Nom du service *</label>
                        <input type="text" name="nom" value="${service.nom}" required class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Slug (URL) *</label>
                        <input type="text" name="slug" value="${service.slug}" required class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Icône</label>
                        <select name="icone" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                            <option value="">Sans icône</option>
                            ${Object.entries(icones).map(([key, emoji]) => 
                                `<option value="${key}" ${service.icone === key ? 'selected' : ''}>${emoji} ${key}</option>`
                            ).join('')}
                        </select>
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Ordre d'affichage</label>
                        <input type="number" name="ordre_affichage" value="${service.ordre_affichage}" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Prix minimum (€)</label>
                        <input type="number" step="0.01" name="prix_min" value="${service.prix_min || ''}" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                    
                    <div>
                        <label class="block text-sm font-medium text-gray-300 mb-2">Prix maximum (€)</label>
                        <input type="number" step="0.01" name="prix_max" value="${service.prix_max || ''}" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Description courte *</label>
                    <textarea name="description_courte" rows="2" required class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">${service.description_courte || ''}</textarea>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Description détaillée</label>
                    <textarea name="description_longue" rows="4" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">${service.description_longue || ''}</textarea>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Meta Title (SEO)</label>
                    <input type="text" name="meta_title" maxlength="70" value="${service.meta_title || ''}" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Meta Description (SEO)</label>
                    <textarea name="meta_description" rows="2" maxlength="160" class="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-xl text-white focus:outline-none focus:border-primary transition-colors">${service.meta_description || ''}</textarea>
                </div>
                
                <div class="flex items-center space-x-3">
                    <input type="checkbox" name="actif" id="actif_edit" ${service.actif ? 'checked' : ''} class="w-5 h-5 rounded border-gray-600 text-primary focus:ring-primary">
                    <label for="actif_edit" class="text-sm text-gray-300">Service actif (visible sur le site)</label>
                </div>
                
                <div class="flex items-center justify-end space-x-4 pt-6 border-t border-gray-800">
                    <button type="button" onclick="closeModal('editModal')" class="px-6 py-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
                        Annuler
                    </button>
                    <button type="submit" class="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-dark font-bold rounded-xl hover:shadow-lg transition-all">
                        💾 Enregistrer
                    </button>
                </div>
            `;
            
            openModal('editModal');
        }
        
        // Confirmation de suppression
        function confirmDelete(id, nom) {
            if (confirm(`Êtes-vous sûr de vouloir supprimer le service "${nom}" ?\n\nCette action est irréversible.`)) {
                document.getElementById('deleteId').value = id;
                document.getElementById('deleteForm').submit();
            }
        }
        
        // Fermer les modals avec Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(modal => {
                    closeModal(modal.id);
                });
            }
        });
        
        // Fermer en cliquant en dehors
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(this.id);
                }
            });
        });
    </script>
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