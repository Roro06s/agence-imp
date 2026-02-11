<?php
/**
 * ============================================
 * DÉTAIL D'UN CONTACT
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';
require_once __DIR__ . '/../classes/Contact.php';

// Vérifier l'authentification
$auth = new Auth();
$auth->requireLogin();
$user = $auth->getCurrentUser();

// Récupérer l'ID du contact
$contactId = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if (!$contactId) {
    header('Location: contacts.php');
    exit;
}

// Récupérer le contact
$contactObj = new Contact();
$result = $contactObj->getById($contactId);

if (!$result['success']) {
    header('Location: contacts.php');
    exit;
}

$contact = $result['data'];

// Messages de feedback
$success = '';
$error = '';

// Traitement du formulaire de mise à jour
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $newStatut = $_POST['statut'] ?? '';
    $notes = $_POST['notes'] ?? null;
    
    if ($newStatut) {
        $updateResult = $contactObj->updateStatut($contactId, $newStatut, $notes);
        
        if ($updateResult['success']) {
            $success = 'Contact mis à jour avec succès !';
            // Recharger les données
            $result = $contactObj->getById($contactId);
            $contact = $result['data'];
        } else {
            $error = $updateResult['message'];
        }
    }
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Détail Contact - Panel Admin</title>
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
                    <a href="contacts.php" class="flex items-center space-x-3 px-4 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-medium">
                        <span>📧</span>
                        <span>Contacts</span>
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
            
            <!-- Header avec bouton retour -->
            <div class="mb-8">
                <a href="contacts.php" class="inline-flex items-center text-gray-400 hover:text-primary transition-colors mb-4">
                    <span class="mr-2">←</span>
                    Retour aux contacts
                </a>
                <h1 class="font-title text-3xl font-bold mb-2">Détail du Contact</h1>
                <p class="text-gray-400">Informations et gestion du message</p>
            </div>

            <!-- Messages de feedback -->
            <?php if ($success): ?>
                <div class="mb-6 bg-green-500/20 border border-green-500/50 rounded-xl p-4">
                    <p class="text-green-400 font-medium">✅ <?php echo htmlspecialchars($success); ?></p>
                </div>
            <?php endif; ?>

            <?php if ($error): ?>
                <div class="mb-6 bg-red-500/20 border border-red-500/50 rounded-xl p-4">
                    <p class="text-red-400 font-medium">❌ <?php echo htmlspecialchars($error); ?></p>
                </div>
            <?php endif; ?>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <!-- Colonne principale - Informations -->
                <div class="lg:col-span-2 space-y-6">
                    
                    <!-- Carte informations client -->
                    <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                        <h2 class="font-title text-xl font-bold mb-6 flex items-center">
                            <span class="mr-2">👤</span>
                            Informations Client
                        </h2>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label class="text-xs text-gray-500 uppercase">Nom complet</label>
                                <p class="text-lg font-medium mt-1"><?php echo htmlspecialchars($contact['nom']); ?></p>
                            </div>
                            
                            <div>
                                <label class="text-xs text-gray-500 uppercase">Email</label>
                                <p class="text-lg mt-1">
                                    <a href="mailto:<?php echo htmlspecialchars($contact['email']); ?>" class="text-primary hover:text-primary/80">
                                        <?php echo htmlspecialchars($contact['email']); ?>
                                    </a>
                                </p>
                            </div>
                            
                            <?php if ($contact['telephone']): ?>
                                <div>
                                    <label class="text-xs text-gray-500 uppercase">Téléphone</label>
                                    <p class="text-lg mt-1">
                                        <a href="tel:<?php echo htmlspecialchars($contact['telephone']); ?>" class="text-primary hover:text-primary/80">
                                            <?php echo htmlspecialchars($contact['telephone']); ?>
                                        </a>
                                    </p>
                                </div>
                            <?php endif; ?>
                            
                            <?php if ($contact['entreprise']): ?>
                                <div>
                                    <label class="text-xs text-gray-500 uppercase">Entreprise</label>
                                    <p class="text-lg mt-1"><?php echo htmlspecialchars($contact['entreprise']); ?></p>
                                </div>
                            <?php endif; ?>
                            
                            <div>
                                <label class="text-xs text-gray-500 uppercase">Service demandé</label>
                                <p class="text-lg mt-1">
                                    <span class="px-3 py-1 bg-primary/10 text-primary rounded-lg text-sm">
                                        <?php echo html_entity_decode($contact['service_demande'], ENT_QUOTES, 'UTF-8'); ?>
                                    </span>
                                </p>
                            </div>
                            
                            <div>
                                <label class="text-xs text-gray-500 uppercase">Date de réception</label>
                                <p class="text-lg mt-1"><?php echo date('d/m/Y à H:i', strtotime($contact['date_creation'])); ?></p>
                            </div>
                        </div>
                    </div>

                    <!-- Message du client -->
                    <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                        <h2 class="font-title text-xl font-bold mb-4 flex items-center">
                            <span class="mr-2">💬</span>
                            Message
                        </h2>
                        <div class="bg-white/5 border border-gray-700 rounded-xl p-6">
                            <p class="text-gray-300 leading-relaxed whitespace-pre-wrap"><?php echo htmlspecialchars($contact['message']); ?></p>
                        </div>
                    </div>

                    <!-- Notes internes -->
                    <?php if ($contact['notes_internes']): ?>
                        <div class="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
                            <h2 class="font-title text-xl font-bold mb-4 flex items-center text-blue-400">
                                <span class="mr-2">📝</span>
                                Notes internes
                            </h2>
                            <p class="text-gray-300 leading-relaxed whitespace-pre-wrap"><?php echo htmlspecialchars($contact['notes_internes']); ?></p>
                        </div>
                    <?php endif; ?>

                </div>

                <!-- Colonne latérale - Actions -->
                <div class="space-y-6">
                    
                    <!-- Statut actuel -->
                    <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                        <h3 class="font-title text-lg font-bold mb-4">Statut Actuel</h3>
                        <?php
                        $statutColors = [
                            'nouveau' => 'bg-primary/20 text-primary border-primary/30',
                            'en_cours' => 'bg-orange-500/20 text-orange-400 border-orange-500/30',
                            'traite' => 'bg-green-500/20 text-green-400 border-green-500/30',
                            'archive' => 'bg-gray-500/20 text-gray-400 border-gray-500/30',
                        ];
                        $statutLabels = [
                            'nouveau' => '✨ Nouveau',
                            'en_cours' => '⏳ En cours',
                            'traite' => '✅ Traité',
                            'archive' => '📦 Archivé',
                        ];
                        $colorClass = $statutColors[$contact['statut']] ?? 'bg-gray-500/20 text-gray-400';
                        $label = $statutLabels[$contact['statut']] ?? $contact['statut'];
                        ?>
                        <div class="flex items-center justify-center px-4 py-3 rounded-xl border <?php echo $colorClass; ?>">
                            <span class="font-bold"><?php echo $label; ?></span>
                        </div>
                    </div>

                    <!-- Priorité -->
                    <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                        <h3 class="font-title text-lg font-bold mb-4">Priorité</h3>
                        <?php
                        $prioriteColors = [
                            'haute' => 'bg-red-500/20 text-red-400 border-red-500/30',
                            'normale' => 'bg-blue-500/20 text-blue-400 border-blue-500/30',
                            'basse' => 'bg-gray-500/20 text-gray-400 border-gray-500/30',
                        ];
                        $prioriteLabels = [
                            'haute' => '🔴 Haute',
                            'normale' => '🔵 Normale',
                            'basse' => '⚪ Basse',
                        ];
                        $colorClass = $prioriteColors[$contact['priorite']] ?? 'bg-gray-500/20 text-gray-400';
                        $label = $prioriteLabels[$contact['priorite']] ?? $contact['priorite'];
                        ?>
                        <div class="flex items-center justify-center px-4 py-3 rounded-xl border <?php echo $colorClass; ?>">
                            <span class="font-bold"><?php echo $label; ?></span>
                        </div>
                    </div>

                    <!-- Formulaire de mise à jour -->
                    <div class="bg-dark text-white border border-gray-800 rounded-2xl p-6">
                        <h3 class="font-title text-lg font-bold mb-4">Modifier le Statut</h3>
                        
                        <form method="POST" action="" class="space-y-4">
                            
                            <!-- Nouveau statut -->
                            <div>
                                <label class="block text-sm text-gray-400 mb-2">Nouveau statut</label>
                                <select name="statut" required class="w-full px-4 py-2 bg-white/10 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary">
                                    <option value="nouveau" <?php echo $contact['statut'] === 'nouveau' ? 'selected' : ''; ?>>✨ Nouveau</option>
                                    <option value="en_cours" <?php echo $contact['statut'] === 'en_cours' ? 'selected' : ''; ?>>⏳ En cours</option>
                                    <option value="traite" <?php echo $contact['statut'] === 'traite' ? 'selected' : ''; ?>>✅ Traité</option>
                                    <option value="archive" <?php echo $contact['statut'] === 'archive' ? 'selected' : ''; ?>>📦 Archivé</option>
                                </select>
                            </div>

                            <!-- Notes internes -->
                            <div>
                                <label class="block text-sm text-gray-400 mb-2">Notes internes (optionnel)</label>
                                <textarea 
                                    name="notes" 
                                    rows="4" 
                                    class="w-full px-4 py-2 bg-white/10 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary resize-none"
                                    placeholder="Ajouter des notes..."
                                ><?php echo htmlspecialchars($contact['notes_internes'] ?? ''); ?></textarea>
                            </div>

                            <!-- Bouton submit -->
                            <button type="submit" class="w-full px-6 py-3 bg-primary hover:bg-primary/80 text-dark font-bold rounded-xl transition-colors">
                                💾 Enregistrer les modifications
                            </button>

                        </form>
                    </div>

                    <!-- Informations tracking -->
                    <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                        <h3 class="font-title text-lg font-bold mb-4">Informations Tracking</h3>
                        <div class="space-y-3 text-sm">
                            <div>
                                <span class="text-gray-500">IP :</span>
                                <span class="text-gray-300 ml-2"><?php echo htmlspecialchars($contact['ip_address'] ?? 'N/A'); ?></span>
                            </div>
                            <div>
                                <span class="text-gray-500">Navigateur :</span>
                                <p class="text-gray-300 text-xs mt-1 break-all"><?php echo htmlspecialchars(substr($contact['user_agent'] ?? 'N/A', 0, 100)); ?></p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </main>

    </div>

</body>
</html>