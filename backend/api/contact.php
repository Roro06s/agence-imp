<?php
/**
 * ============================================
 * API ENDPOINT : CONTACT
 * ============================================
 * URL : /backend/api/contact.php
 * Méthodes acceptées : POST, GET, PUT, DELETE
 * ============================================
 */

// ✅ CORS : Autoriser React à communiquer
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ['https://agenceimperial.fr', 'https://www.agenceimperial.fr'])) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header('Access-Control-Allow-Origin: https://www.agenceimperial.fr');
}
header('Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Gérer les requêtes OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Activer les erreurs pour debug
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Inclure les fichiers nécessaires
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Contact.php';

// ============================================
// ROUTEUR : Gestion des différentes méthodes HTTP
// ============================================

// Récupérer la méthode HTTP utilisée (POST, GET, PUT, DELETE)
$method = $_SERVER['REQUEST_METHOD'];

// Switch selon la méthode HTTP
switch ($method) {
    
    // ========================================
    // POST : Créer un nouveau contact
    // ========================================
    case 'POST':
        handleCreateContact();
        break;
    
    // ========================================
    // GET : Récupérer les contacts
    // ========================================
    case 'GET':
        handleGetContacts();
        break;
    
    // ========================================
    // PUT : Mettre à jour un contact
    // ========================================
    case 'PUT':
        handleUpdateContact();
        break;
    
    // ========================================
    // DELETE : Supprimer (archiver) un contact
    // ========================================
    case 'DELETE':
        handleDeleteContact();
        break;
    
    // ========================================
    // Méthode non autorisée
    // ========================================
    default:
        jsonResponse(false, null, 'Méthode HTTP non autorisée');
        break;
}


// ============================================
// FONCTION 1 : Créer un contact (POST)
// ============================================
function handleCreateContact() {
    try {
        // 1. Récupérer les données JSON envoyées par React
        $input = file_get_contents('php://input');
        $data = json_decode($input, true);
        
        // 2. Vérifier que les données sont présentes
        if (!$data) {
            jsonResponse(false, null, 'Aucune donnée reçue');
            return;
        }
        
        // 3. Créer une nouvelle instance de Contact
        $contact = new Contact();
        
        // 4. Assigner les données aux propriétés
        $contact = new Contact();
        
        // 5. Appeler la méthode create() qui enregistre en BDD
        $result = $contact->create($data);
        
        // 6. Retourner la réponse JSON
        if ($result['success']) {
            // Succès - Code HTTP 200
            http_response_code(200);
            jsonResponse(true, ['id' => $result['id']], $result['message']);
        } else {
            // Erreur validation - Code HTTP 400
            http_response_code(400);
            jsonResponse(false, $result['errors'] ?? null, $result['message']);
        }
        
    } catch (Exception $e) {
        // Erreur serveur - Code HTTP 500
        http_response_code(500);
        logError("Erreur API create contact: " . $e->getMessage());
        jsonResponse(false, null, 'Erreur serveur lors de l\'enregistrement');
    }
}


// ============================================
// FONCTION 2 : Récupérer les contacts (GET)
// ============================================
function handleGetContacts() {
    try {
        // 1. Créer une instance de Contact
        $contact = new Contact();
        
        // 2. Récupérer les paramètres de requête (query params)
        // Exemple : /api/contact.php?statut=nouveau&limit=20
        $filters = [];
        
        if (isset($_GET['statut'])) {
            $filters['statut'] = $_GET['statut'];
        }
        
        if (isset($_GET['service'])) {
            $filters['service'] = $_GET['service'];
        }
        
        if (isset($_GET['date_from'])) {
            $filters['date_from'] = $_GET['date_from'];
        }
        
        // 3. Pagination
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 50;
        $offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;
        
        // 4. Si un ID est fourni, récupérer un seul contact
        if (isset($_GET['id'])) {
            $id = (int)$_GET['id'];
            $result = $contact->getById($id);
        } else {
            // Sinon, récupérer tous les contacts (avec filtres)
            $result = $contact->getAll($filters, $limit, $offset);
        }
        
        // 5. Retourner la réponse
        if ($result['success']) {
            jsonResponse(true, $result['data'], 'Contacts récupérés avec succès');
        } else {
            jsonResponse(false, null, $result['message']);
        }
        
    } catch (Exception $e) {
        http_response_code(500);
        logError("Erreur API get contacts: " . $e->getMessage());
        jsonResponse(false, null, 'Erreur serveur lors de la récupération');
    }
}


// ============================================
// FONCTION 3 : Mettre à jour un contact (PUT)
// ============================================
function handleUpdateContact() {
    try {
        // 1. Récupérer les données JSON
        $input = file_get_contents('php://input');
        $data = json_decode($input, true);
        
        // 2. Vérifier que l'ID est présent
        if (!isset($data['id'])) {
            jsonResponse(false, null, 'ID du contact manquant');
            return;
        }
        
        // 3. Créer une instance
        $contact = new Contact();
        
        // 4. Mettre à jour le statut (et les notes si présentes)
        $id = (int)$data['id'];
        $statut = $data['statut'] ?? '';
        $notes = $data['notes'] ?? null;
        
        $result = $contact->updateStatut($id, $statut, $notes);
        
        // 5. Retourner la réponse
        if ($result['success']) {
            jsonResponse(true, null, $result['message']);
        } else {
            jsonResponse(false, null, $result['message']);
        }
        
    } catch (Exception $e) {
        http_response_code(500);
        logError("Erreur API update contact: " . $e->getMessage());
        jsonResponse(false, null, 'Erreur serveur lors de la mise à jour');
    }
}


// ============================================
// FONCTION 4 : Supprimer un contact (DELETE)
// ============================================
function handleDeleteContact() {
    try {
        // 1. Récupérer l'ID depuis les paramètres de requête
        // Exemple : DELETE /api/contact.php?id=42
        if (!isset($_GET['id'])) {
            jsonResponse(false, null, 'ID du contact manquant');
            return;
        }
        
        $id = (int)$_GET['id'];
        
        // 2. Créer une instance
        $contact = new Contact();
        
        // 3. Supprimer (archiver) le contact
        $result = $contact->delete($id);
        
        // 4. Retourner la réponse
        if ($result['success']) {
            jsonResponse(true, null, $result['message']);
        } else {
            jsonResponse(false, null, $result['message']);
        }
        
    } catch (Exception $e) {
        http_response_code(500);
        logError("Erreur API delete contact: " . $e->getMessage());
        jsonResponse(false, null, 'Erreur serveur lors de la suppression');
    }
}


// ============================================
// FONCTION 5 : Statistiques (bonus)
// ============================================
// Endpoint pour récupérer les stats
// URL : /api/contact.php?action=stats
if (isset($_GET['action']) && $_GET['action'] === 'stats') {
    try {
        $contact = new Contact();
        $result = $contact->countByStatut();
        
        if ($result['success']) {
            jsonResponse(true, $result['data'], 'Statistiques récupérées');
        } else {
            jsonResponse(false, null, 'Erreur récupération statistiques');
        }
    } catch (Exception $e) {
        http_response_code(500);
        logError("Erreur API stats: " . $e->getMessage());
        jsonResponse(false, null, 'Erreur serveur');
    }
}

?>