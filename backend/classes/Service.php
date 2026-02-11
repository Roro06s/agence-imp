<?php
/**
 * ============================================
 * CLASSE SERVICE
 * Gestion des services de l'agence
 * ============================================
 */

class Service {
    private $conn;
    private $table = 'services';
    
    /**
     * Constructeur
     */
    public function __construct() {
        // Récupérer la connexion PDO depuis Database
        $this->conn = Database::getInstance()->getConnection();
    }
    
    /**
     * Récupérer tous les services
     * 
     * @param array $filters Filtres optionnels (ex: ['actif' => 1])
     * @param int $limit Limite de résultats (0 = tous)
     * @param int $offset Décalage pour pagination
     * @return array
     */
    public function getAll($filters = [], $limit = 0, $offset = 0) {
        try {
            $sql = "SELECT * FROM {$this->table} WHERE 1=1";
            $params = [];
            
            // Appliquer les filtres
            if (isset($filters['actif'])) {
                $sql .= " AND actif = :actif";
                $params[':actif'] = $filters['actif'];
            }
            
            if (isset($filters['slug'])) {
                $sql .= " AND slug = :slug";
                $params[':slug'] = $filters['slug'];
            }
            
            // Tri par défaut
            if (isset($filters['ordre_affichage'])) {
                $sql .= " ORDER BY ordre_affichage ASC";
            } else {
                $sql .= " ORDER BY date_creation DESC";
            }
            
            // Limite et offset
            if ($limit > 0) {
                $sql .= " LIMIT :limit OFFSET :offset";
                $params[':limit'] = $limit;
                $params[':offset'] = $offset;
            }
            
            // Préparer et exécuter
            $stmt = $this->conn->prepare($sql);
            
            // Bind des paramètres LIMIT/OFFSET séparément (PDO exige des entiers)
            if ($limit > 0) {
                $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
                $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
            }
            
            // Bind des autres paramètres
            foreach ($params as $key => $value) {
                if ($key !== ':limit' && $key !== ':offset') {
                    $stmt->bindValue($key, $value);
                }
            }
            
            $stmt->execute();
            $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            return [
                'success' => true,
                'data' => $services,
                'total' => count($services)
            ];
            
        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Erreur lors de la récupération des services : ' . $e->getMessage(),
                'data' => []
            ];
        }
    }
    
    /**
     * Récupérer un service par son ID
     * 
     * @param int $id
     * @return array
     */
    public function getById($id) {
        try {
            $sql = "SELECT * FROM {$this->table} WHERE id = :id";
            $stmt = $this->conn->prepare($sql);
            $stmt->bindValue(':id', $id, PDO::PARAM_INT);
            $stmt->execute();
            
            $service = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$service) {
                return [
                    'success' => false,
                    'message' => 'Service non trouvé',
                    'data' => null
                ];
            }
            
            return [
                'success' => true,
                'data' => $service
            ];
            
        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Erreur lors de la récupération du service : ' . $e->getMessage(),
                'data' => null
            ];
        }
    }
    
    /**
     * Récupérer un service par son slug
     * 
     * @param string $slug
     * @return array
     */
    public function getBySlug($slug) {
        try {
            $sql = "SELECT * FROM {$this->table} WHERE slug = :slug";
            $stmt = $this->conn->prepare($sql);
            $stmt->bindValue(':slug', $slug, PDO::PARAM_STR);
            $stmt->execute();
            
            $service = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$service) {
                return [
                    'success' => false,
                    'message' => 'Service non trouvé',
                    'data' => null
                ];
            }
            
            return [
                'success' => true,
                'data' => $service
            ];
            
        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Erreur lors de la récupération du service : ' . $e->getMessage(),
                'data' => null
            ];
        }
    }
    
    /**
     * Créer un nouveau service
     * 
     * @param array $data Données du service
     * @return array
     */
    public function create($data) {
        try {
            // Validation
            if (empty($data['nom']) || empty($data['slug'])) {
                return [
                    'success' => false,
                    'message' => 'Le nom et le slug sont obligatoires'
                ];
            }
            
            // Vérifier si le slug existe déjà
            $checkSlug = $this->getBySlug($data['slug']);
            if ($checkSlug['success']) {
                return [
                    'success' => false,
                    'message' => 'Ce slug existe déjà. Veuillez en choisir un autre.'
                ];
            }
            
            // Préparer les données
            $nom = $data['nom'];
            $slug = $data['slug'];
            $description_courte = $data['description_courte'] ?? null;
            $description_longue = $data['description_longue'] ?? null;
            $icone = $data['icone'] ?? null;
            $prix_min = $data['prix_min'] ?? null;
            $prix_max = $data['prix_max'] ?? null;
            $actif = isset($data['actif']) ? (int)$data['actif'] : 1;
            $ordre_affichage = $data['ordre_affichage'] ?? 0;
            $meta_title = $data['meta_title'] ?? null;
            $meta_description = $data['meta_description'] ?? null;
            
            // Insertion
            $sql = "INSERT INTO {$this->table} 
                    (nom, slug, description_courte, description_longue, icone, prix_min, prix_max, actif, ordre_affichage, meta_title, meta_description) 
                    VALUES (:nom, :slug, :description_courte, :description_longue, :icone, :prix_min, :prix_max, :actif, :ordre_affichage, :meta_title, :meta_description)";
            
            $stmt = $this->conn->prepare($sql);
            $stmt->bindValue(':nom', $nom);
            $stmt->bindValue(':slug', $slug);
            $stmt->bindValue(':description_courte', $description_courte);
            $stmt->bindValue(':description_longue', $description_longue);
            $stmt->bindValue(':icone', $icone);
            $stmt->bindValue(':prix_min', $prix_min);
            $stmt->bindValue(':prix_max', $prix_max);
            $stmt->bindValue(':actif', $actif, PDO::PARAM_INT);
            $stmt->bindValue(':ordre_affichage', $ordre_affichage, PDO::PARAM_INT);
            $stmt->bindValue(':meta_title', $meta_title);
            $stmt->bindValue(':meta_description', $meta_description);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Service créé avec succès',
                    'id' => $this->conn->lastInsertId()
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Erreur lors de la création du service'
                ];
            }
            
        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Erreur lors de la création : ' . $e->getMessage()
            ];
        }
    }
    
    /**
     * Mettre à jour un service
     * 
     * @param int $id ID du service
     * @param array $data Nouvelles données
     * @return array
     */
    public function update($id, $data) {
        try {
            // Vérifier que le service existe
            $service = $this->getById($id);
            if (!$service['success']) {
                return [
                    'success' => false,
                    'message' => 'Service non trouvé'
                ];
            }
            
            // Vérifier le slug si modifié
            if (isset($data['slug']) && $data['slug'] !== $service['data']['slug']) {
                $checkSlug = $this->getBySlug($data['slug']);
                if ($checkSlug['success']) {
                    return [
                        'success' => false,
                        'message' => 'Ce slug existe déjà'
                    ];
                }
            }
            
            // Construire la requête dynamiquement
            $fields = [];
            $params = [];
            
            $allowedFields = [
                'nom', 'slug', 'description_courte', 'description_longue', 
                'icone', 'prix_min', 'prix_max', 'actif', 'ordre_affichage',
                'meta_title', 'meta_description'
            ];
            
            foreach ($allowedFields as $field) {
                if (isset($data[$field])) {
                    $fields[] = "$field = :$field";
                    $params[":$field"] = $data[$field];
                }
            }
            
            if (empty($fields)) {
                return [
                    'success' => false,
                    'message' => 'Aucune donnée à mettre à jour'
                ];
            }
            
            $sql = "UPDATE {$this->table} SET " . implode(', ', $fields) . " WHERE id = :id";
            $params[':id'] = $id;
            
            $stmt = $this->conn->prepare($sql);
            
            if ($stmt->execute($params)) {
                return [
                    'success' => true,
                    'message' => 'Service mis à jour avec succès'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Erreur lors de la mise à jour'
                ];
            }
            
        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Erreur lors de la mise à jour : ' . $e->getMessage()
            ];
        }
    }
    
    /**
     * Supprimer un service
     * 
     * @param int $id
     * @return array
     */
    public function delete($id) {
        try {
            // Vérifier que le service existe
            $service = $this->getById($id);
            if (!$service['success']) {
                return [
                    'success' => false,
                    'message' => 'Service non trouvé'
                ];
            }
            
            $sql = "DELETE FROM {$this->table} WHERE id = :id";
            $stmt = $this->conn->prepare($sql);
            $stmt->bindValue(':id', $id, PDO::PARAM_INT);
            
            if ($stmt->execute()) {
                return [
                    'success' => true,
                    'message' => 'Service supprimé avec succès'
                ];
            } else {
                return [
                    'success' => false,
                    'message' => 'Erreur lors de la suppression'
                ];
            }
            
        } catch (PDOException $e) {
            return [
                'success' => false,
                'message' => 'Erreur lors de la suppression : ' . $e->getMessage()
            ];
        }
    }
    
    /**
     * Compter le nombre total de services
     * 
     * @param array $filters Filtres optionnels
     * @return int
     */
    public function count($filters = []) {
        try {
            $sql = "SELECT COUNT(*) as total FROM {$this->table} WHERE 1=1";
            $params = [];
            
            if (isset($filters['actif'])) {
                $sql .= " AND actif = :actif";
                $params[':actif'] = $filters['actif'];
            }
            
            $stmt = $this->conn->prepare($sql);
            
            foreach ($params as $key => $value) {
                $stmt->bindValue($key, $value);
            }
            
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            return (int)$result['total'];
            
        } catch (PDOException $e) {
            return 0;
        }
    }
    
    /**
     * Activer/Désactiver un service
     * 
     * @param int $id
     * @param bool $actif
     * @return array
     */
    public function toggleActif($id, $actif) {
        return $this->update($id, ['actif' => $actif ? 1 : 0]);
    }
    
    /**
     * Récupérer les services actifs uniquement
     * 
     * @return array
     */
    public function getActifs() {
        return $this->getAll(['actif' => 1, 'ordre_affichage' => 'ASC']);
    }
}