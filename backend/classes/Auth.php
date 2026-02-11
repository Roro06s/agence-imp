<?php
/**
 * ============================================
 * CLASSE AUTH - Gestion de l'authentification
 * ============================================
 * Gère les connexions, sessions et sécurité
 * ============================================
 */

// Inclure la configuration
require_once __DIR__ . '/../config/database.php';

class Auth {
    
    private $db;
    private $table = 'utilisateurs';
    
    // Propriétés de l'utilisateur connecté
    public $id;
    public $username;
    public $email;
    public $nom;
    public $prenom;
    public $role;
    
    /**
     * Constructeur - Initialise la connexion DB et démarre la session
     */
    public function __construct() {
        $this->db = getDB();
        
        // Démarrer la session si pas déjà démarrée
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
    }
    
    
    // ============================================
    // CONNEXION (LOGIN)
    // ============================================
    
    /**
     * Connecte un utilisateur
     * 
     * @param string $username Identifiant
     * @param string $password Mot de passe
     * @return array Résultat de la connexion
     */
    public function login($username, $password) {
        try {
            // 1. Récupérer l'utilisateur par username
            $query = "SELECT * FROM " . $this->table . " 
                      WHERE username = :username 
                      AND actif = 1 
                      LIMIT 1";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':username', $username);
            $stmt->execute();
            
            $user = $stmt->fetch(PDO::FETCH_ASSOC);
            
            // 2. Vérifier si l'utilisateur existe
            if (!$user) {
                return [
                    'success' => false,
                    'message' => 'Identifiant ou mot de passe incorrect'
                ];
            }
            
            // 3. Vérifier le mot de passe
            if (!password_verify($password, $user['password_hash'])) {
                return [
                    'success' => false,
                    'message' => 'Identifiant ou mot de passe incorrect'
                ];
            }
            
            // 4. Créer la session
            $this->createSession($user);
            
            // 5. Mettre à jour la dernière connexion
            $this->updateLastLogin($user['id']);
            
            return [
                'success' => true,
                'message' => 'Connexion réussie',
                'user' => [
                    'id' => $user['id'],
                    'username' => $user['username'],
                    'nom' => $user['nom'],
                    'role' => $user['role']
                ]
            ];
            
        } catch (PDOException $e) {
            logError("Erreur login: " . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Erreur lors de la connexion'
            ];
        }
    }
    
    
    // ============================================
    // DÉCONNEXION (LOGOUT)
    // ============================================
    
    /**
     * Déconnecte l'utilisateur
     */
    public function logout() {
        // Détruire toutes les variables de session
        $_SESSION = [];
        
        // Détruire la session
        session_destroy();
        
        // Rediriger vers la page de connexion
        header('Location: login.php');
        exit;
    }
    
    
    // ============================================
    // VÉRIFICATION D'AUTHENTIFICATION
    // ============================================
    
    /**
     * Vérifie si l'utilisateur est connecté
     * 
     * @return bool True si connecté
     */
    public function isLoggedIn() {
        return isset($_SESSION['user_id']) && !empty($_SESSION['user_id']);
    }
    
    
    /**
     * Vérifie si l'utilisateur a un rôle spécifique
     * 
     * @param string $role Rôle requis (admin, manager, commercial)
     * @return bool True si le rôle correspond
     */
    public function hasRole($role) {
        return $this->isLoggedIn() && $_SESSION['user_role'] === $role;
    }
    
    
    /**
     * Force la connexion - Redirige vers login si pas connecté
     */
    public function requireLogin() {
        if (!$this->isLoggedIn()) {
            header('Location: login.php');
            exit;
        }
    }
    
    
    /**
     * Force un rôle spécifique
     * 
     * @param string $role Rôle requis
     */
    public function requireRole($role) {
        $this->requireLogin();
        
        if (!$this->hasRole($role)) {
            die("Accès refusé. Rôle requis : " . $role);
        }
    }
    
    
    // ============================================
    // GESTION DES SESSIONS
    // ============================================
    
    /**
     * Crée une session pour l'utilisateur
     * 
     * @param array $user Données de l'utilisateur
     */
    private function createSession($user) {
        // Regénérer l'ID de session (sécurité)
        session_regenerate_id(true);
        
        // Stocker les informations dans la session
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['user_email'] = $user['email'];
        $_SESSION['user_nom'] = $user['nom'];
        $_SESSION['user_prenom'] = $user['prenom'];
        $_SESSION['user_role'] = $user['role'];
        $_SESSION['login_time'] = time();
    }
    
    
    /**
     * Récupère les infos de l'utilisateur connecté
     * 
     * @return array|null Infos utilisateur ou null
     */
    public function getCurrentUser() {
        if (!$this->isLoggedIn()) {
            return null;
        }
        
        return [
            'id' => $_SESSION['user_id'],
            'username' => $_SESSION['username'],
            'email' => $_SESSION['user_email'],
            'nom' => $_SESSION['user_nom'],
            'prenom' => $_SESSION['user_prenom'],
            'role' => $_SESSION['user_role']
        ];
    }
    
    
    // ============================================
    // GESTION DES UTILISATEURS
    // ============================================
    
    /**
     * Créer un nouvel utilisateur
     * 
     * @param array $data Données de l'utilisateur
     * @return array Résultat de la création
     */
    public function createUser($data) {
        try {
            // Valider les données
            if (empty($data['username']) || empty($data['password']) || empty($data['email'])) {
                return [
                    'success' => false,
                    'message' => 'Tous les champs sont obligatoires'
                ];
            }
            
            // Vérifier si le username existe déjà
            if ($this->usernameExists($data['username'])) {
                return [
                    'success' => false,
                    'message' => 'Ce nom d\'utilisateur existe déjà'
                ];
            }
            
            // Hasher le mot de passe
            $passwordHash = password_hash($data['password'], PASSWORD_BCRYPT);
            
            // Insérer en base
            $query = "INSERT INTO " . $this->table . " 
                      SET username = :username,
                          email = :email,
                          password_hash = :password,
                          nom = :nom,
                          prenom = :prenom,
                          role = :role";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':username', $data['username']);
            $stmt->bindParam(':email', $data['email']);
            $stmt->bindParam(':password', $passwordHash);
            $stmt->bindParam(':nom', $data['nom']);
            $stmt->bindParam(':prenom', $data['prenom']);
            $role = $data['role'] ?? 'commercial';
            $stmt->bindParam(':role', $role);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Utilisateur créé avec succès',
                    'id' => $this->db->lastInsertId()
                ];
            }
            
            return [
                'success' => false,
                'message' => 'Erreur lors de la création'
            ];
            
        } catch (PDOException $e) {
            logError("Erreur création utilisateur: " . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Erreur lors de la création'
            ];
        }
    }
    
    
    /**
     * Vérifie si un username existe déjà
     * 
     * @param string $username Username à vérifier
     * @return bool True si existe
     */
    private function usernameExists($username) {
        $query = "SELECT id FROM " . $this->table . " WHERE username = :username LIMIT 1";
        $stmt = $this->db->prepare($query);
        $stmt->bindParam(':username', $username);
        $stmt->execute();
        
        return $stmt->rowCount() > 0;
    }
    
    
    /**
     * Change le mot de passe d'un utilisateur
     * 
     * @param int $userId ID de l'utilisateur
     * @param string $newPassword Nouveau mot de passe
     * @return array Résultat du changement
     */
    public function changePassword($userId, $newPassword) {
        try {
            $passwordHash = password_hash($newPassword, PASSWORD_BCRYPT);
            
            $query = "UPDATE " . $this->table . " 
                      SET password_hash = :password 
                      WHERE id = :id";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':password', $passwordHash);
            $stmt->bindParam(':id', $userId, PDO::PARAM_INT);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Mot de passe modifié avec succès'
                ];
            }
            
            return [
                'success' => false,
                'message' => 'Erreur lors de la modification'
            ];
            
        } catch (PDOException $e) {
            logError("Erreur changement mot de passe: " . $e->getMessage());
            
            return [
                'success' => false,
                'message' => 'Erreur lors de la modification'
            ];
        }
    }
    
    
    // ============================================
    // HELPERS
    // ============================================
    
    /**
     * Met à jour la date de dernière connexion
     * 
     * @param int $userId ID de l'utilisateur
     */
    private function updateLastLogin($userId) {
        try {
            $query = "UPDATE " . $this->table . " 
                      SET derniere_connexion = NOW() 
                      WHERE id = :id";
            
            $stmt = $this->db->prepare($query);
            $stmt->bindParam(':id', $userId, PDO::PARAM_INT);
            $stmt->execute();
            
        } catch (PDOException $e) {
            // Log silencieux (pas grave si ça échoue)
            logError("Erreur update last login: " . $e->getMessage());
        }
    }
}

?>