-- ============================================
-- BASE DE DONNÉES : AGENCE IMP
-- Description : Structure complète pour site agence
-- Créé le : 2025-01-05
-- ============================================

-- Créer la base de données (si elle n'existe pas)

-- ============================================
-- TABLE 1 : CONTACTS
-- Stocke tous les messages du formulaire de contact
-- ============================================
CREATE TABLE IF NOT EXISTS contacts (
    -- ID unique auto-incrémenté (clé primaire)
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- Informations du contact
    nom VARCHAR(100) NOT NULL COMMENT 'Nom complet du client',
    email VARCHAR(150) NOT NULL COMMENT 'Email du client',
    telephone VARCHAR(20) DEFAULT NULL COMMENT 'Numéro de téléphone (optionnel)',
    entreprise VARCHAR(150) DEFAULT NULL COMMENT 'Nom de l\'entreprise (optionnel)',
    
    -- Service demandé
    service_demande VARCHAR(100) NOT NULL COMMENT 'Service sélectionné dans le formulaire',
    
    -- Message
    message TEXT NOT NULL COMMENT 'Message détaillé du client',
    
    -- Métadonnées
    statut ENUM('nouveau', 'en_cours', 'traite', 'archive') DEFAULT 'nouveau' 
        COMMENT 'Statut de traitement de la demande',
    
    priorite ENUM('basse', 'normale', 'haute') DEFAULT 'normale' 
        COMMENT 'Niveau de priorité',
    
    -- Horodatage
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Date de réception',
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP 
        COMMENT 'Dernière modification',
    
    -- Notes internes (pour l'admin)
    notes_internes TEXT DEFAULT NULL COMMENT 'Notes ajoutées par l\'équipe',
    
    -- Tracking
    ip_address VARCHAR(45) DEFAULT NULL COMMENT 'Adresse IP du visiteur',
    user_agent TEXT DEFAULT NULL COMMENT 'Navigateur utilisé',
    
    -- Index pour optimiser les recherches
    INDEX idx_statut (statut),
    INDEX idx_service (service_demande),
    INDEX idx_date (date_creation),
    INDEX idx_email (email)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Formulaires de contact reçus';


-- ============================================
-- TABLE 2 : SERVICES
-- Liste des services proposés par l'agence
-- ============================================
CREATE TABLE IF NOT EXISTS services (
    -- ID unique
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- Informations du service
    nom VARCHAR(150) NOT NULL COMMENT 'Nom du service',
    slug VARCHAR(150) NOT NULL UNIQUE COMMENT 'URL-friendly (ex: seo-sea)',
    description_courte TEXT COMMENT 'Description résumée (pour cards)',
    description_longue TEXT COMMENT 'Description détaillée (page service)',
    
    -- Icône (pour affichage)
    icone VARCHAR(50) DEFAULT NULL COMMENT 'Nom de l\'icône (ex: chart, code, design)',
    
    -- Pricing
    prix_min DECIMAL(10,2) DEFAULT NULL COMMENT 'Prix minimum en euros',
    prix_max DECIMAL(10,2) DEFAULT NULL COMMENT 'Prix maximum en euros',
    
    -- Visibilité
    actif BOOLEAN DEFAULT TRUE COMMENT 'Service visible sur le site ?',
    ordre_affichage INT DEFAULT 0 COMMENT 'Ordre d\'affichage sur le site',
    
    -- SEO
    meta_title VARCHAR(70) DEFAULT NULL COMMENT 'Titre SEO',
    meta_description VARCHAR(160) DEFAULT NULL COMMENT 'Description SEO',
    
    -- Horodatage
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_actif (actif),
    INDEX idx_ordre (ordre_affichage)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Services proposés par l\'agence';


-- ============================================
-- TABLE 3 : DEVIS
-- Demandes de devis détaillées
-- ============================================
CREATE TABLE IF NOT EXISTS devis (
    -- ID unique
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- Référence du devis (généré automatiquement)
    reference VARCHAR(20) UNIQUE NOT NULL COMMENT 'Ex: DEV-2025-0001',
    
    -- Informations client
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telephone VARCHAR(20) DEFAULT NULL,
    entreprise VARCHAR(150) DEFAULT NULL,
    
    -- Service lié (relation avec table services)
    service_id INT UNSIGNED DEFAULT NULL,
    service_nom VARCHAR(100) NOT NULL COMMENT 'Nom du service (copie pour historique)',
    
    -- Détails du projet
    description_projet TEXT NOT NULL COMMENT 'Description détaillée du besoin',
    budget_estime ENUM('moins_5k', '5k_10k', '10k_25k', '25k_50k', 'plus_50k') 
        DEFAULT NULL COMMENT 'Budget estimé',
    delai_souhaite VARCHAR(50) DEFAULT NULL COMMENT 'Ex: Urgent, 1 mois, 3 mois',
    
    -- Statut du devis
    statut ENUM('recu', 'en_etude', 'envoye', 'accepte', 'refuse', 'expire') 
        DEFAULT 'recu' COMMENT 'État d\'avancement',
    
    -- Montant proposé
    montant_propose DECIMAL(10,2) DEFAULT NULL COMMENT 'Montant en euros',
    
    -- Dates importantes
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_envoi_devis TIMESTAMP NULL DEFAULT NULL,
    date_reponse TIMESTAMP NULL DEFAULT NULL,
    date_expiration DATE DEFAULT NULL COMMENT 'Date limite de validité',
    
    -- Fichiers
    fichier_devis VARCHAR(255) DEFAULT NULL COMMENT 'Chemin vers PDF du devis',
    
    -- Notes
    notes_internes TEXT DEFAULT NULL,
    
    -- Tracking
    ip_address VARCHAR(45) DEFAULT NULL,
    
    -- Index
    INDEX idx_statut (statut),
    INDEX idx_email (email),
    INDEX idx_date (date_creation),
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Demandes de devis clients';


-- ============================================
-- TABLE 4 : UTILISATEURS (Admin)
-- Comptes pour accéder au panel admin
-- ============================================
CREATE TABLE IF NOT EXISTS utilisateurs (
    -- ID unique
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- Informations de connexion
    username VARCHAR(50) NOT NULL UNIQUE COMMENT 'Identifiant de connexion',
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL COMMENT 'Mot de passe hashé (bcrypt)',
    
    -- Informations personnelles
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    
    -- Rôle et permissions
    role ENUM('admin', 'manager', 'commercial') DEFAULT 'commercial' 
        COMMENT 'Niveau d\'accès',
    actif BOOLEAN DEFAULT TRUE COMMENT 'Compte actif ?',
    
    -- Sécurité
    derniere_connexion TIMESTAMP NULL DEFAULT NULL,
    token_reset VARCHAR(100) DEFAULT NULL COMMENT 'Token pour reset password',
    token_expiration TIMESTAMP NULL DEFAULT NULL,
    
    -- Horodatage
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_modification TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_username (username),
    INDEX idx_email (email),
    INDEX idx_actif (actif)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Utilisateurs du panel admin';


-- ============================================
-- TABLE 5 : STATISTIQUES
-- Tracking des visites et actions sur le site
-- ============================================
CREATE TABLE IF NOT EXISTS statistiques (
    -- ID unique
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- Type d'événement
    type_evenement ENUM('visite', 'formulaire_contact', 'demande_devis', 'telechargement') 
        NOT NULL COMMENT 'Type d\'action',
    
    -- Page concernée
    page VARCHAR(255) DEFAULT NULL COMMENT 'URL de la page',
    
    -- Données tracking
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    referrer VARCHAR(255) DEFAULT NULL COMMENT 'D\'où vient le visiteur',
    
    -- Géolocalisation (optionnel)
    pays VARCHAR(50) DEFAULT NULL,
    ville VARCHAR(100) DEFAULT NULL,
    
    -- Horodatage
    date_evenement TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Index
    INDEX idx_type (type_evenement),
    INDEX idx_date (date_evenement),
    INDEX idx_page (page)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Statistiques et tracking du site';


-- ============================================
-- DONNÉES INITIALES
-- Insertion des services de base
-- ============================================
INSERT INTO services (nom, slug, description_courte, icone, ordre_affichage, actif) VALUES
('Audit & Stratégie Digitale', 'audit-strategie', 'Analyse approfondie de votre présence en ligne et élaboration d\'une stratégie claire et efficace.', 'chart-line', 1, TRUE),
('Création & Design', 'creation-design', 'Conception d\'identités visuelles modernes : logos, chartes graphiques, visuels et supports.', 'palette', 2, TRUE),
('Développement d\'Applications', 'developpement-applications', 'Création d\'outils sur-mesure et d\'applications web pour faciliter le travail d\'équipe.', 'code', 3, TRUE),
('Intelligence Artificielle', 'intelligence-artificielle', 'Intégration de l\'IA pour automatiser les tâches et optimiser les performances.', 'brain', 4, TRUE),
('SEO & SEA', 'seo-sea', 'Amélioration de votre positionnement sur Google grâce au référencement naturel et payant.', 'search', 5, TRUE),
('Marketing Digital', 'marketing-digital', 'Gestion de votre communication sur les réseaux sociaux et campagnes publicitaires.', 'megaphone', 6, TRUE),
('Formations Professionnelles', 'formations', 'Formation de vos équipes aux outils numériques et stratégies de communication.', 'graduation-cap', 7, TRUE),
('Accompagnement Premium', 'accompagnement-premium', 'Suivi personnalisé avec un interlocuteur unique dédié à votre projet 24/7.', 'star', 8, TRUE);


-- ============================================
-- CRÉATION UTILISATEUR ADMIN PAR DÉFAUT
-- Username: admin | Password: Admin2025! (À CHANGER!)
-- ============================================
INSERT INTO utilisateurs (username, email, password_hash, nom, prenom, role) VALUES
('admin', 'admin@agence-imp.fr', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Administrateur', 'Système', 'admin');
-- Note: Le mot de passe par défaut est "Admin2025!" - PENSE À LE CHANGER via le panel admin!


-- ============================================
-- VUES UTILES (Requêtes pré-définies)
-- ============================================

-- Vue : Contacts récents non traités
CREATE OR REPLACE VIEW contacts_a_traiter AS
SELECT 
    id,
    nom,
    email,
    telephone,
    entreprise,
    service_demande,
    message,
    priorite,
    date_creation
FROM contacts
WHERE statut = 'nouveau'
ORDER BY priorite DESC, date_creation DESC;


-- Vue : Statistiques du mois en cours
CREATE OR REPLACE VIEW stats_mois_actuel AS
SELECT 
    DATE(date_evenement) as jour,
    type_evenement,
    COUNT(*) as nombre
FROM statistiques
WHERE MONTH(date_evenement) = MONTH(CURRENT_DATE())
  AND YEAR(date_evenement) = YEAR(CURRENT_DATE())
GROUP BY jour, type_evenement
ORDER BY jour DESC;


-- ============================================
-- TRIGGERS (Actions automatiques)
-- ============================================

-- Trigger : Générer automatiquement une référence pour les devis
DELIMITER //
CREATE TRIGGER before_insert_devis
BEFORE INSERT ON devis
FOR EACH ROW
BEGIN
    DECLARE next_num INT;
    DECLARE ref_year VARCHAR(4);
    
    SET ref_year = YEAR(CURRENT_DATE());
    
    SELECT COALESCE(MAX(CAST(SUBSTRING(reference, 10) AS UNSIGNED)), 0) + 1 
    INTO next_num
    FROM devis
    WHERE reference LIKE CONCAT('DEV-', ref_year, '-%');
    
    SET NEW.reference = CONCAT('DEV-', ref_year, '-', LPAD(next_num, 4, '0'));
END//
DELIMITER ;


-- ============================================
-- FIN DU SCRIPT
-- ============================================

-- Afficher un message de succès
SELECT 'Base de données créée avec succès!' AS message;