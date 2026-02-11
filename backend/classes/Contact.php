<?php
/**
 * ============================================
 * CLASSE CONTACT - Gestion des contacts
 * ============================================
 */

class Contact {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }

    /**
     * Créer un nouveau contact
     */
    public function create($data) {
        try {
            // Validation des données
            if (empty($data['nom']) || empty($data['email'])) {
                return ['success' => false, 'message' => 'Nom et email requis'];
            }

            // Validation email
            if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
                return ['success' => false, 'message' => 'Email invalide'];
            }

            // Validation message (minimum 5 caractères au lieu de 10)
        if (!empty($data['message']) && strlen($data['message']) < 5) {
    return ['success' => false, 'message' => 'Le message doit contenir au moins 5 caractères'];
}
      $sql = "INSERT INTO contacts (
    nom, 
    email, 
    telephone, 
    entreprise, 
    service_demande, 
    message, 
    ip_address, 
    user_agent
) VALUES (
    :nom, 
    :email, 
    :telephone, 
    :entreprise, 
    :service_demande, 
    :message, 
    :ip_address, 
    :user_agent
)";

$stmt = $this->db->prepare($sql);

$result = $stmt->execute([
    ':nom' => htmlspecialchars($data['nom']),
    ':email' => htmlspecialchars($data['email']),
    ':telephone' => htmlspecialchars($data['telephone'] ?? ''),
    ':entreprise' => htmlspecialchars($data['entreprise'] ?? ''),
    ':service_demande' => htmlspecialchars($data['service'] ?? 'Non spécifié'),
    ':message' => htmlspecialchars($data['message']),
    ':ip_address' => $_SERVER['REMOTE_ADDR'] ?? 'Unknown',
    ':user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown'
]);
            if ($result) {
                return [
                    'success' => true,
                    'message' => 'Contact enregistré avec succès',
                    'id' => $this->db->lastInsertId()
                ];
            }

            return ['success' => false, 'message' => 'Erreur lors de l\'enregistrement'];

        } catch (PDOException $e) {
            error_log("Erreur création contact: " . $e->getMessage());
            return ['success' => false, 'message' => 'Erreur technique: ' . $e->getMessage()];
        }
    }

    /**
     * Récupérer tous les contacts avec filtres
     */
    public function getAll($filters = [], $limit = 50, $offset = 0) {
        try {
            $sql = "SELECT * FROM contacts WHERE 1=1";
            $params = [];

            // Filtres
            if (!empty($filters['statut'])) {
                $sql .= " AND statut = :statut";
                $params[':statut'] = $filters['statut'];
            }

            if (!empty($filters['service'])) {
                $sql .= " AND service_demande = :service";
                $params[':service'] = $filters['service'];
            }

            if (!empty($filters['search'])) {
                $sql .= " AND (nom LIKE :search OR email LIKE :search OR entreprise LIKE :search)";
                $params[':search'] = '%' . $filters['search'] . '%';
            }

            $sql .= " ORDER BY date_creation DESC LIMIT :limit OFFSET :offset";

            $stmt = $this->db->prepare($sql);
            
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value);
            }
            
            $stmt->bindValue(':limit', (int)$limit, PDO::PARAM_INT);
            $stmt->bindValue(':offset', (int)$offset, PDO::PARAM_INT);
            
            $stmt->execute();
            $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

            return ['success' => true, 'data' => $results];

        } catch (PDOException $e) {
            error_log("Erreur récupération contacts: " . $e->getMessage());
            return ['success' => false, 'message' => 'Erreur technique'];
        }
    }

    /**
     * Récupérer un contact par ID
     */
    public function getById($id) {
        try {
            $sql = "SELECT * FROM contacts WHERE id = :id";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([':id' => $id]);
            
            $result = $stmt->fetch(PDO::FETCH_ASSOC);

            if ($result) {
                return ['success' => true, 'data' => $result];
            }

            return ['success' => false, 'message' => 'Contact non trouvé'];

        } catch (PDOException $e) {
            error_log("Erreur récupération contact: " . $e->getMessage());
            return ['success' => false, 'message' => 'Erreur technique'];
        }
    }

    /**
     * Mettre à jour le statut d'un contact
     */
    public function updateStatut($id, $statut, $notes = null) {
        try {
            $sql = "UPDATE contacts SET 
                    statut = :statut, 
                    notes_internes = :notes,
                    date_modification = NOW()
                    WHERE id = :id";

            $stmt = $this->db->prepare($sql);
            $result = $stmt->execute([
                ':id' => $id,
                ':statut' => $statut,
                ':notes' => $notes
            ]);

            if ($result) {
                return ['success' => true, 'message' => 'Statut mis à jour'];
            }

            return ['success' => false, 'message' => 'Erreur lors de la mise à jour'];

        } catch (PDOException $e) {
            error_log("Erreur mise à jour statut: " . $e->getMessage());
            return ['success' => false, 'message' => 'Erreur technique'];
        }
    }

    /**
     * ✅ NOUVELLE MÉTHODE : Supprimer un contact
     */
    public function delete($id) {
        try {
            // Vérifier que le contact existe et est traité
            $contact = $this->getById($id);
            
            if (!$contact['success']) {
                return ['success' => false, 'message' => 'Contact introuvable'];
            }

            if ($contact['data']['statut'] !== 'traite') {
                return ['success' => false, 'message' => 'Seuls les contacts traités peuvent être supprimés'];
            }

            // Supprimer le contact
            $sql = "DELETE FROM contacts WHERE id = :id";
            $stmt = $this->db->prepare($sql);
            $result = $stmt->execute([':id' => $id]);

            if ($result) {
                return ['success' => true, 'message' => 'Contact supprimé avec succès'];
            }

            return ['success' => false, 'message' => 'Erreur lors de la suppression'];

        } catch (PDOException $e) {
            error_log("Erreur suppression contact: " . $e->getMessage());
            return ['success' => false, 'message' => 'Erreur technique: ' . $e->getMessage()];
        }
    }

    /**
     * Compter les contacts par statut
     */
    public function countByStatut() {
        try {
            $sql = "SELECT statut, COUNT(*) as count FROM contacts GROUP BY statut";
            $stmt = $this->db->query($sql);
            $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

            $counts = [
                'nouveau' => 0,
                'en_cours' => 0,
                'traite' => 0,
                'archive' => 0
            ];

            foreach ($results as $row) {
                $counts[$row['statut']] = (int)$row['count'];
            }

            return ['success' => true, 'data' => $counts];

        } catch (PDOException $e) {
            error_log("Erreur comptage contacts: " . $e->getMessage());
            return ['success' => false, 'message' => 'Erreur technique'];
        }
    }
}