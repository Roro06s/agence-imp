<?php
/**
 * ============================================
 * SUPPRESSION DE CONTACT
 * ============================================
 */

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../classes/Auth.php';
require_once __DIR__ . '/../classes/Contact.php';

// Vérifier l'authentification
$auth = new Auth();
$auth->requireLogin();

// Réponse JSON
header('Content-Type: application/json; charset=utf-8');

try {
    // Vérifier la méthode
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Méthode non autorisée');
    }

    // Récupérer l'ID du contact
    $data = json_decode(file_get_contents('php://input'), true);
    $contactId = $data['id'] ?? null;

    if (!$contactId) {
        throw new Exception('ID du contact manquant');
    }

    // Récupérer le contact pour vérifier qu'il est bien traité
    $contact = new Contact();
    $contactData = $contact->getById($contactId);

    if (!$contactData['success']) {
        throw new Exception('Contact introuvable');
    }

    // Vérifier que le contact est traité
    if ($contactData['data']['statut'] !== 'traite') {
        throw new Exception('Seuls les contacts traités peuvent être supprimés');
    }

    // Supprimer le contact
    $result = $contact->delete($contactId);

    if ($result['success']) {
        echo json_encode([
            'success' => true,
            'message' => 'Contact supprimé avec succès'
        ]);
    } else {
        throw new Exception($result['message'] ?? 'Erreur lors de la suppression');
    }

} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
}