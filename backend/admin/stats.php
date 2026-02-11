<?php
/**
 * ============================================
 * STATISTIQUES AVANCÉES - Panel Admin
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';
require_once __DIR__ . '/../classes/Contact.php';
require_once __DIR__ . '/../classes/Service.php';

// Vérifier l'authentification
$auth = new Auth();
$auth->requireLogin();
$user = $auth->getCurrentUser();

// Instances des classes
$contactClass = new Contact();
$serviceClass = new Service();

// Récupérer les données pour les stats
$statsStatut = $contactClass->countByStatut();
$allContacts = $contactClass->getAll([], 1000, 0); // Récupérer tous les contacts
$allServices = $serviceClass->getAll(['actif' => 1]);

// Préparer les données pour les graphiques
$contacts = $allContacts['data'] ?? [];

// Stats globales
$totalContacts = count($contacts);
$nouveaux = count(array_filter($contacts, fn($c) => $c['statut'] === 'nouveau'));
$enCours = count(array_filter($contacts, fn($c) => $c['statut'] === 'en_cours'));
$traites = count(array_filter($contacts, fn($c) => $c['statut'] === 'traite'));
$archives = count(array_filter($contacts, fn($c) => $c['statut'] === 'archive'));

// Taux de conversion
$tauxConversion = $totalContacts > 0 ? round(($traites / $totalContacts) * 100, 1) : 0;
$tauxEnCours = $totalContacts > 0 ? round((($enCours + $traites) / $totalContacts) * 100, 1) : 0;

// Stats par service
$statsParService = [];
foreach ($contacts as $contact) {
    $service = $contact['service_demande'];
    if (!isset($statsParService[$service])) {
        $statsParService[$service] = [
            'total' => 0,
            'nouveau' => 0,
            'en_cours' => 0,
            'traite' => 0,
            'archive' => 0
        ];
    }
    $statsParService[$service]['total']++;
    $statsParService[$service][$contact['statut']]++;
}

// Stats par mois (12 derniers mois)
$statsParMois = [];
for ($i = 11; $i >= 0; $i--) {
    $mois = date('Y-m', strtotime("-$i months"));
    $statsParMois[$mois] = [
        'mois' => date('M Y', strtotime("-$i months")),
        'total' => 0,
        'nouveau' => 0,
        'traite' => 0
    ];
}

foreach ($contacts as $contact) {
    $mois = date('Y-m', strtotime($contact['date_creation']));
    if (isset($statsParMois[$mois])) {
        $statsParMois[$mois]['total']++;
        if ($contact['statut'] === 'nouveau') $statsParMois[$mois]['nouveau']++;
        if ($contact['statut'] === 'traite') $statsParMois[$mois]['traite']++;
    }
}

// Stats par priorité
$prioriteBasse = count(array_filter($contacts, fn($c) => $c['priorite'] === 'basse'));
$prioriteNormale = count(array_filter($contacts, fn($c) => $c['priorite'] === 'normale'));
$prioriteHaute = count(array_filter($contacts, fn($c) => $c['priorite'] === 'haute'));

// Contacts récents (30 derniers jours)
$date30JoursAvant = date('Y-m-d', strtotime('-30 days'));
$contactsRecents = array_filter($contacts, fn($c) => $c['date_creation'] >= $date30JoursAvant);
$nbContactsRecents = count($contactsRecents);

// Moyenne de contacts par jour (30 derniers jours)
$moyenneParJour = round($nbContactsRecents / 30, 1);

// Temps moyen de traitement (estimation)
$contactsTraites = array_filter($contacts, fn($c) => $c['statut'] === 'traite');
$tempsTraitement = [];
foreach ($contactsTraites as $contact) {
    $debut = strtotime($contact['date_creation']);
    $fin = strtotime($contact['date_modification']);
    $jours = ($fin - $debut) / 86400;
    if ($jours > 0 && $jours < 365) { // Exclure les valeurs aberrantes
        $tempsTraitement[] = $jours;
    }
}
$tempsTraitementMoyen = !empty($tempsTraitement) ? round(array_sum($tempsTraitement) / count($tempsTraitement), 1) : 0;

// Préparer les données JSON pour les graphiques
$chartMoisLabels = array_column($statsParMois, 'mois');
$chartMoisTotal = array_column($statsParMois, 'total');
$chartMoisNouveaux = array_column($statsParMois, 'nouveau');
$chartMoisTraites = array_column($statsParMois, 'traite');

$chartServiceLabels = array_keys($statsParService);
$chartServiceValues = array_column($statsParService, 'total');
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Statistiques - Panel Admin</title>
    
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
        };
    </script>
    
    <!-- ApexCharts CDN -->
    <script src="https://cdn.jsdelivr.net/npm/apexcharts"></script>
    
    <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
        body { font-family: 'Montserrat', sans-serif; }
        .font-title { font-family: 'Cinzel', serif; }
        
        @keyframes countUp {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .kpi-animate {
            animation: countUp 0.5s ease forwards;
        }
        
        .apexcharts-tooltip {
            background: rgba(0, 0, 0, 0.9) !important;
            border: 1px solid #D4AF37 !important;
            color: white !important;
        }
        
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
                    <a href="services.php" class="flex items-center space-x-3 px-4 py-3 hover:bg-white/5 rounded-xl text-gray-400 hover:text-white transition-colors">
                        <span>⚙️</span>
                        <span>Services</span>
                    </a>
                    <a href="stats.php" class="flex items-center space-x-3 px-4 py-3 bg-primary/10 border border-primary/30 rounded-xl text-primary font-medium">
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
        <main class="flex-1 p-8 overflow-y-auto">
            
            <!-- Header -->
            <div class="mb-8">
                <h1 class="font-title text-3xl font-bold mb-2">Statistiques Avancées 📈</h1>
                <p class="text-gray-400">Analyse détaillée de l'activité de votre agence</p>
            </div>

            <!-- KPIs principaux -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                
                <!-- Total Contacts -->
                <div class="stat-card bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/30 rounded-2xl p-6 kpi-animate" style="--card-glow: rgba(59, 130, 246, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-blue-400 text-sm font-medium uppercase tracking-wide">Total Contacts</span>
                        <span class="text-4xl">📊</span>
                    </div>
                    <h3 class="text-4xl font-bold mb-2"><?php echo $totalContacts; ?></h3>
                    <p class="text-gray-400 text-sm">Depuis le début</p>
                </div>

                <!-- Taux de conversion -->
                <div class="stat-card bg-gradient-to-br from-primary/20 to-secondary/10 border border-primary/30 rounded-2xl p-6 kpi-animate" style="--card-glow: rgba(212, 175, 55, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-primary text-sm font-medium uppercase tracking-wide">Taux de conversion</span>
                        <span class="text-4xl">🎯</span>
                    </div>
                    <h3 class="text-4xl font-bold mb-2"><?php echo $tauxConversion; ?>%</h3>
                    <p class="text-gray-400 text-sm">Contacts traités</p>
                </div>

                <!-- Contacts ce mois -->
                <div class="stat-card bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/30 rounded-2xl p-6 kpi-animate" style="--card-glow: rgba(34, 197, 94, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-green-400 text-sm font-medium uppercase tracking-wide">30 derniers jours</span>
                        <span class="text-4xl">📅</span>
                    </div>
                    <h3 class="text-4xl font-bold mb-2"><?php echo $nbContactsRecents; ?></h3>
                    <p class="text-gray-400 text-sm">Moy. <?php echo $moyenneParJour; ?> / jour</p>
                </div>

                <!-- Temps moyen -->
                <div class="stat-card bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-500/30 rounded-2xl p-6 kpi-animate" style="--card-glow: rgba(166, 36, 206, 0.55);">
                    <div class="flex items-center justify-between mb-4">
                        <span class="text-purple-400 text-sm font-medium uppercase tracking-wide">Temps Traitement</span>
                        <span class="text-4xl">⏱️</span>
                    </div>
                    <h3 class="text-4xl font-bold mb-2"><?php echo $tempsTraitementMoyen; ?></h3>
                    <p class="text-gray-400 text-sm">Jours en moyenne</p>
                </div>

            </div>

            <!-- Graphiques -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                
                <!-- Évolution dans le temps -->
                <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                    <h2 class="font-title text-xl font-bold mb-6">📈 Évolution sur 12 mois</h2>
                    <div id="chartEvolution"></div>
                </div>

                <!-- Stats par statut (donut) -->
                <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                    <h2 class="font-title text-xl font-bold mb-6">🎯 Répartition par Statut</h2>
                    <div id="chartStatut"></div>
                </div>

            </div>

            <!-- Graphiques supplémentaires -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                
                <!-- Stats par service -->
                <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                    <h2 class="font-title text-xl font-bold mb-6">💼 Demandes par Service</h2>
                    <div id="chartServices"></div>
                </div>

                <!-- Stats par priorité -->
                <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                    <h2 class="font-title text-xl font-bold mb-6">🔥 Urgence des Contacts</h2>
                    <p class="text-sm text-gray-400 mb-4">
                        Répartition selon le niveau de priorité assigné aux demandes
                    </p>
                    <div id="chartPriorite"></div>
                </div>

            </div>

            <!-- Tableau détaillé par service -->
            <div class="bg-white/5 border border-gray-800 rounded-2xl p-6">
                <h2 class="font-title text-2xl font-bold mb-6">📋 Détail par Service</h2>
                
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="border-b border-gray-800">
                                <th class="text-left py-4 px-4 text-gray-400 font-medium">Service</th>
                                <th class="text-center py-4 px-4 text-gray-400 font-medium">Total</th>
                                <th class="text-center py-4 px-4 text-gray-400 font-medium">Nouveaux</th>
                                <th class="text-center py-4 px-4 text-gray-400 font-medium">En cours</th>
                                <th class="text-center py-4 px-4 text-gray-400 font-medium">Traités</th>
                                <th class="text-center py-4 px-4 text-gray-400 font-medium">Taux</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($statsParService as $service => $stats): ?>
                                <tr class="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                                    <td class="py-4 px-4 font-medium">
                                        <?php echo html_entity_decode($service, ENT_QUOTES, 'UTF-8'); ?>
                                    </td>
                                    <td class="text-center py-4 px-4">
                                        <span class="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full font-bold">
                                            <?php echo $stats['total']; ?>
                                        </span>
                                    </td>
                                    <td class="text-center py-4 px-4 text-primary"><?php echo $stats['nouveau']; ?></td>
                                    <td class="text-center py-4 px-4 text-orange-400"><?php echo $stats['en_cours']; ?></td>
                                    <td class="text-center py-4 px-4 text-green-400"><?php echo $stats['traite']; ?></td>
                                    <td class="text-center py-4 px-4">
                                        <?php 
                                        $taux = $stats['total'] > 0 ? round(($stats['traite'] / $stats['total']) * 100, 1) : 0;
                                        $colorClass = $taux >= 70 ? 'text-green-400' : ($taux >= 40 ? 'text-orange-400' : 'text-red-400');
                                        ?>
                                        <span class="<?php echo $colorClass; ?> font-bold"><?php echo $taux; ?>%</span>
                                    </td>
                                </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </div>

        </main>

    </div>

    <script>
        // Configuration commune
        const commonOptions = {
            chart: {
                fontFamily: 'Montserrat, sans-serif',
                toolbar: { show: false },
                background: 'transparent',
            },
            theme: {
                mode: 'dark',
                palette: 'palette1'
            },
            colors: ['#D4AF37', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
            dataLabels: { enabled: false },
            legend: {
                labels: { colors: '#9CA3AF' },
                fontFamily: 'Montserrat, sans-serif',
            },
            grid: {
                borderColor: '#374151',
                strokeDashArray: 4,
            },
            tooltip: {
                theme: 'dark',
                style: {
                    fontSize: '12px',
                    fontFamily: 'Montserrat, sans-serif',
                }
            }
        };

        // 1. Graphique d'évolution (ligne)
        const optionsEvolution = {
            ...commonOptions,
            series: [{
                name: 'Total',
                data: <?php echo json_encode($chartMoisTotal); ?>
            }, {
                name: 'Nouveaux',
                data: <?php echo json_encode($chartMoisNouveaux); ?>
            }, {
                name: 'Traités',
                data: <?php echo json_encode($chartMoisTraites); ?>
            }],
            chart: {
                ...commonOptions.chart,
                type: 'area',
                height: 350,
                animations: {
                    enabled: true,
                    easing: 'easeinout',
                    speed: 800,
                }
            },
            stroke: {
                curve: 'smooth',
                width: 3
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.4,
                    opacityTo: 0.1,
                }
            },
            xaxis: {
                categories: <?php echo json_encode($chartMoisLabels); ?>,
                labels: { style: { colors: '#9CA3AF' } }
            },
            yaxis: {
                labels: { style: { colors: '#9CA3AF' } }
            }
        };
        const chartEvolution = new ApexCharts(document.querySelector("#chartEvolution"), optionsEvolution);
        chartEvolution.render();

        // 2. Graphique par statut (donut)
        const optionsStatut = {
            ...commonOptions,
            series: [<?php echo $nouveaux; ?>, <?php echo $enCours; ?>, <?php echo $traites; ?>, <?php echo $archives; ?>],
            chart: {
                ...commonOptions.chart,
                type: 'donut',
                height: 350,
            },
            labels: ['Nouveaux', 'En cours', 'Traités', 'Archivés'],
            colors: ['#D4AF37', '#F59E0B', '#10B981', '#6B7280'],
            plotOptions: {
                pie: {
                    donut: {
                        size: '70%',
                        labels: {
                            show: true,
                            total: {
                                show: true,
                                label: 'Total',
                                fontSize: '20px',
                                fontWeight: 700,
                                color: '#D4AF37',
                                formatter: () => '<?php echo $totalContacts; ?>'
                            }
                        }
                    }
                }
            }
        };
        const chartStatut = new ApexCharts(document.querySelector("#chartStatut"), optionsStatut);
        chartStatut.render();

        // 3. Graphique par service (bar horizontal) - ✅ DÉCODAGE HTML
        const optionsServices = {
            ...commonOptions,
            series: [{
                name: 'Demandes',
                data: <?php echo json_encode($chartServiceValues); ?>
            }],
            chart: {
                ...commonOptions.chart,
                type: 'bar',
                height: 350,
            },
            plotOptions: {
                bar: {
                    borderRadius: 8,
                    horizontal: true,
                    distributed: true,
                    dataLabels: { position: 'top' }
                }
            },
            dataLabels: {
                enabled: true,
                style: { colors: ['#fff'] }
            },
            xaxis: {
                categories: <?php echo json_encode(array_map(function($label) {
                    return html_entity_decode($label, ENT_QUOTES, 'UTF-8');
                }, $chartServiceLabels)); ?>,
                labels: { style: { colors: '#9CA3AF' } }
            },
            yaxis: {
                labels: { 
                    style: { colors: '#9CA3AF' },
                    maxWidth: 200
                }
            }
        };
        const chartServices = new ApexCharts(document.querySelector("#chartServices"), optionsServices);
        chartServices.render();

        // 4. Graphique par priorité (radial) - ✅ AVEC NOMBRES + EXPLICATION
        const optionsPriorite = {
            ...commonOptions,
            series: [
                <?php echo $totalContacts > 0 ? round(($prioriteBasse / $totalContacts) * 100, 1) : 0; ?>,
                <?php echo $totalContacts > 0 ? round(($prioriteNormale / $totalContacts) * 100, 1) : 0; ?>,
                <?php echo $totalContacts > 0 ? round(($prioriteHaute / $totalContacts) * 100, 1) : 0; ?>
            ],
            chart: {
                ...commonOptions.chart,
                type: 'radialBar',
                height: 350,
            },
            plotOptions: {
                radialBar: {
                    dataLabels: {
                        name: {
                            fontSize: '14px',
                            color: '#9CA3AF'
                        },
                        value: {
                            fontSize: '20px',
                            fontWeight: 700,
                            color: '#D4AF37',
                            formatter: (val) => val.toFixed(1) + '%'
                        },
                        total: {
                            show: true,
                            label: 'Total contacts',
                            fontSize: '16px',
                            color: '#9CA3AF',
                            formatter: () => '<?php echo $totalContacts; ?> contacts'
                        }
                    }
                }
            },
            labels: [
                'Basse (<?php echo $prioriteBasse; ?>)', 
                'Normale (<?php echo $prioriteNormale; ?>)', 
                'Haute (<?php echo $prioriteHaute; ?>)'
            ],
            colors: ['#10B981', '#3B82F6', '#EF4444']
        };
        const chartPriorite = new ApexCharts(document.querySelector("#chartPriorite"), optionsPriorite);
        chartPriorite.render();
    </script>

    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const cards = document.querySelectorAll('.stat-card');

            cards.forEach(card => {
                card.addEventListener('mousemove', function(e) {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const relativeX = (x / rect.width) * 100;
                    const relativeY = (y / rect.height) * 100;
                    
                    card.style.setProperty('--glow-x', relativeX + '%');
                    card.style.setProperty('--glow-y', relativeY + '%');
                });
            });
        });
    </script>
</body>
</html>