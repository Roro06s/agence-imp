<?php
/**
 * ============================================
 * CONFIGURATION BASE DE DONNÉES
 * ============================================
 * Fichier central de connexion à MySQL
 * Utilisé par toutes les API et classes
 * ============================================
 */

// ============================================
// 1. CONFIGURATION - Paramètres de connexion
// ============================================

// Informations de connexion MySQL
define('DB_HOST', 'agenczfimperial.mysql.db');           // Serveur (localhost avec XAMPP)
define('DB_NAME', 'agenczfimperial');          // Nom de la base de données
define('DB_USER', 'agenczfimperial');                // Utilisateur (root par défaut XAMPP)
define('DB_PASS', 'Imperial83');                    // Mot de passe (vide par défaut XAMPP)
define('DB_CHARSET', 'utf8mb4');          // Encodage des caractères
// Configuration PHP
define('DISPLAY_ERRORS', true);           // Afficher les erreurs (DEV mode)
// En PRODUCTION, mettre à false !

// Configuration timezone (pour les dates)
date_default_timezone_set('Europe/Paris');


// ============================================
// 2. CLASSE DATABASE - Gestion de la connexion
// ============================================

class Database {
    
    // Propriété statique = une seule instance pour toute l'application
    private static $instance = null;
    private $connection;
    
    /**
     * CONSTRUCTEUR PRIVÉ
     * Empêche la création directe d'objets (pattern Singleton)
     */
    private function __construct() {
        $this->connect();
    }
    
    /**
     * MÉTHODE CONNECT
     * Établit la connexion à la base de données
     */
    private function connect() {
        try {
            // DSN = Data Source Name (chaîne de connexion)
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
            
            // Options PDO pour une meilleure sécurité et performance
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,  // Lève des exceptions en cas d'erreur
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,        // Retourne des tableaux associatifs
                PDO::ATTR_EMULATE_PREPARES   => false,                   // Vraies requêtes préparées (plus sûr)
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"      // Force l'encodage UTF-8
            ];
            
            // Création de la connexion PDO
            $this->connection = new PDO($dsn, DB_USER, DB_PASS, $options);
            
            // Message de succès (optionnel, pour debug)
            if (DISPLAY_ERRORS) {
                // echo "✅ Connexion réussie à la base de données<br>";
            }
            
        } catch (PDOException $e) {
            // En cas d'erreur de connexion
            $this->handleConnectionError($e);
        }
    }
    
    /**
     * PATTERN SINGLETON
     * Garantit qu'on n'a qu'UNE SEULE connexion dans toute l'appli
     * 
     * @return Database Instance unique de la classe
     */
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    /**
     * RÉCUPÉRER LA CONNEXION PDO
     * 
     * @return PDO Objet de connexion
     */
    public function getConnection() {
        return $this->connection;
    }
    
    /**
     * GESTION DES ERREURS DE CONNEXION
     * 
     * @param PDOException $e Exception levée
     */
    private function handleConnectionError($e) {
        // Log de l'erreur (pour les développeurs)
        error_log("❌ ERREUR DB: " . $e->getMessage());
        
        // Message utilisateur (sans détails sensibles)
        if (DISPLAY_ERRORS) {
            // En développement, on affiche l'erreur détaillée
            die("
                <div style='font-family: Arial; padding: 20px; background: #ff4444; color: white; border-radius: 10px;'>
                    <h2>❌ Erreur de connexion à la base de données</h2>
                    <p><strong>Message :</strong> {$e->getMessage()}</p>
                    <p><strong>Code :</strong> {$e->getCode()}</p>
                    <hr>
                    <h3>Solutions possibles :</h3>
                    <ul>
                        <li>Vérifiez que XAMPP est démarré (Apache + MySQL)</li>
                        <li>Vérifiez les identifiants dans config/database.php</li>
                        <li>Vérifiez que la base 'agence_imp' existe dans phpMyAdmin</li>
                    </ul>
                </div>
            ");
        } else {
            // En production, message générique
            die("
                <div style='font-family: Arial; padding: 20px; background: #333; color: white;'>
                    <h2>Service temporairement indisponible</h2>
                    <p>Nous travaillons à résoudre le problème. Réessayez dans quelques instants.</p>
                </div>
            ");
        }
    }
    
    /**
     * FERMER LA CONNEXION
     * (Optionnel, PHP le fait automatiquement à la fin du script)
     */
    public function closeConnection() {
        $this->connection = null;
    }
    
    /**
     * EMPÊCHER LE CLONAGE
     * (Partie du pattern Singleton)
     */
    private function __clone() {}
    
    /**
     * EMPÊCHER LA DÉSÉRIALISATION
     * (Partie du pattern Singleton)
     */
    public function __wakeup() {
        throw new Exception("Cannot unserialize singleton");
    }
}


// ============================================
// 3. FONCTIONS UTILITAIRES
// ============================================

/**
 * FONCTION : Récupérer la connexion facilement
 * 
 * @return PDO Connexion à la base
 */
function getDB() {
    return Database::getInstance()->getConnection();
}

/**
 * FONCTION : Échapper les données pour éviter les injections SQL
 * (PDO le fait déjà avec les requêtes préparées, mais utile pour du debug)
 * 
 * @param string $data Données à échapper
 * @return string Données sécurisées
 */
function escape($data) {
    return htmlspecialchars(strip_tags(trim($data)));
}

/**
 * FONCTION : Valider une adresse email
 * 
 * @param string $email Email à valider
 * @return bool True si valide
 */
function isValidEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * FONCTION : Valider un numéro de téléphone français
 * 
 * @param string $phone Numéro à valider
 * @return bool True si valide
 */
function isValidPhone($phone) {
    // Retire les espaces, points, tirets
    $phone = preg_replace('/[\s\.\-]/', '', $phone);
    
    // Vérifie le format (06, 07, 01-05, +33)
    return preg_match('/^(?:(?:\+|00)33|0)[1-9](?:[0-9]{8})$/', $phone);
}

/**
 * FONCTION : Réponse JSON standardisée
 * 
 * @param bool $success Succès ou échec
 * @param mixed $data Données à retourner
 * @param string $message Message optionnel
 */
function jsonResponse($success, $data = null, $message = '') {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code($success ? 200 : 400);
    
    echo json_encode([
        'success' => $success,
        'data' => $data,
        'message' => $message,
        'timestamp' => time()
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    
    exit;
}

/**
 * FONCTION : Logger une erreur dans un fichier
 * 
 * @param string $message Message d'erreur
 */
function logError($message) {
    $logFile = __DIR__ . '/../logs/errors.log';
    $logDir = dirname($logFile);
    
    // Créer le dossier logs s'il n'existe pas
    if (!is_dir($logDir)) {
        mkdir($logDir, 0755, true);
    }
    
    $timestamp = date('Y-m-d H:i:s');
    $logMessage = "[$timestamp] $message\n";
    
    file_put_contents($logFile, $logMessage, FILE_APPEND);
}


// ============================================
// 4. CONFIGURATION CORS (pour React)
// ============================================

/**
 * Permet à React (localhost:5173) de communiquer avec l'API PHP
 */
function enableCORS() {
    // Autoriser les requêtes depuis React en développement
    header('Access-Control-Allow-Origin: http://localhost:5173');
    
    // Méthodes HTTP autorisées
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    
    // Headers autorisés
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    
    // Credentials (cookies, sessions)
    header('Access-Control-Allow-Credentials: true');
    
    // Cache des options preflight (1 heure)
    header('Access-Control-Max-Age: 3600');
    
    // Gérer la requête OPTIONS (preflight)
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}


// ============================================
// 5. INITIALISATION
// ============================================

// Activer l'affichage des erreurs en mode développement
if (DISPLAY_ERRORS) {
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);
} else {
    // En production, masquer les erreurs
    ini_set('display_errors', 0);
    error_reporting(0);
}

// ============================================
// 6. TEST DE CONNEXION (optionnel)
// ============================================

// Décommente cette ligne pour tester la connexion :
// $db = Database::getInstance();
//echo "✅ Configuration chargée avec succès !";

?>