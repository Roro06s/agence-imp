<?php
// TEMPORAIRE : Afficher les erreurs PHP pour debug
error_reporting(E_ALL);
ini_set('display_errors', 1);

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, ['https://agenceimperial.fr', 'https://www.agenceimperial.fr'])) {
    header("Access-Control-Allow-Origin: $origin");
} else {
    header('Access-Control-Allow-Origin: https://www.agenceimperial.fr');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Gestion des requêtes OPTIONS (preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Vérifier que c'est bien une requête POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Méthode non autorisée']);
    exit();
}

// Inclure les fichiers nécessaires
require_once '../config/database.php';
require_once '../config/email-config.php';
require_once '../PHPMailer/src/PHPMailer.php';
require_once '../PHPMailer/src/SMTP.php';
require_once '../PHPMailer/src/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

try {
    // Récupérer les données du formulaire
    $data = json_decode(file_get_contents('php://input'), true);
    
    // Validation des données obligatoires
    if (empty($data['nom']) || empty($data['prenom']) || empty($data['email']) || empty($data['module_id'])) {
        throw new Exception('Champs obligatoires manquants');
    }
    
    // Nettoyer les données
    $nom = htmlspecialchars(trim($data['nom']));
    $prenom = htmlspecialchars(trim($data['prenom']));
    $email = filter_var(trim($data['email']), FILTER_VALIDATE_EMAIL);
    $entreprise = isset($data['entreprise']) ? htmlspecialchars(trim($data['entreprise'])) : '';
    $telephone = isset($data['telephone']) ? htmlspecialchars(trim($data['telephone'])) : '';
    $module_id = htmlspecialchars(trim($data['module_id']));
    $module_title = htmlspecialchars(trim($data['module_title']));
    $message = isset($data['message']) ? htmlspecialchars(trim($data['message'])) : '';
    
    // Vérifier que l'email est valide
    if (!$email) {
        throw new Exception('Email invalide');
    }
    
    // Mapper les IDs de modules aux fichiers PDF
    $pdfFiles = [
        'vente-prospection' => 'vente-prospection.pdf',
        'gestion-projet' => 'gestion-projet.pdf',
        'entrepreneuriat' => 'entrepreneuriat.pdf',
        'management' => 'management.pdf',
        'crm' => 'crm.pdf'
    ];
    
    // Vérifier que le module existe
    if (!isset($pdfFiles[$module_id])) {
        throw new Exception('Module de formation invalide');
    }
    
    $pdfPath = __DIR__ . '/../pdfs/' . $pdfFiles[$module_id];
    
    // Vérifier que le fichier PDF existe
    if (!file_exists($pdfPath)) {
        throw new Exception('Fichier PDF introuvable : ' . $pdfFiles[$module_id] . ' (chemin: ' . $pdfPath . ')');
    }
    
    // ✅ CORRECTION ICI : Utiliser getInstance() au lieu de new Database()
    $db = Database::getInstance()->getConnection();
    
    $query = "INSERT INTO formation_requests (nom, prenom, email, entreprise, telephone, module_id, module_title, message) 
              VALUES (:nom, :prenom, :email, :entreprise, :telephone, :module_id, :module_title, :message)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':nom', $nom);
    $stmt->bindParam(':prenom', $prenom);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':entreprise', $entreprise);
    $stmt->bindParam(':telephone', $telephone);
    $stmt->bindParam(':module_id', $module_id);
    $stmt->bindParam(':module_title', $module_title);
    $stmt->bindParam(':message', $message);
    
    if (!$stmt->execute()) {
        throw new Exception('Erreur lors de l\'enregistrement dans la base de données');
    }
    
    // Envoyer l'email avec PHPMailer
    $mail = new PHPMailer(true);
    
    // Configuration SMTP
    $mail->isSMTP();
    $mail->Host = SMTP_HOST;
    $mail->SMTPAuth = true;
    $mail->Username = SMTP_USERNAME;
    $mail->Password = SMTP_PASSWORD;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = SMTP_PORT;
    $mail->CharSet = 'UTF-8';
    
    // Expéditeur et destinataire
    $mail->setFrom(SMTP_FROM_EMAIL, SMTP_FROM_NAME);
    $mail->addAddress($email, $prenom . ' ' . $nom);
    
    // Ajouter le PDF en pièce jointe
    $mail->addAttachment($pdfPath, $pdfFiles[$module_id]);
    
    // Contenu de l'email
    $mail->isHTML(true);
    $mail->Subject = 'Votre plaquette de formation - ' . $module_title;
    
    $emailBody = "
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%); color: #000; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            .button { display: inline-block; background: #D4AF37; color: #000; padding: 12px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>🎓 Votre Plaquette de Formation</h1>
            </div>
            <div class='content'>
                <p>Bonjour <strong>" . $prenom . " " . $nom . "</strong>,</p>
                
                <p>Merci de votre intérêt pour notre formation :</p>
                <p style='font-size: 18px; color: #D4AF37;'><strong>" . $module_title . "</strong></p>
                
                <p>Vous trouverez en pièce jointe la plaquette détaillée comprenant :</p>
                <ul>
                    <li>✅ Le programme complet de la formation</li>
                    <li>✅ Les objectifs pédagogiques</li>
                    <li>✅ Les tarifs et modalités</li>
                    <li>✅ Les informations pratiques</li>
                </ul>
                
                <p>Notre équipe vous recontactera sous <strong>24h ouvrées</strong> pour répondre à toutes vos questions et vous accompagner dans votre projet de formation.</p>
                
                <p>En attendant, n'hésitez pas à nous contacter :</p>
                <p>
                    📞 <strong>Téléphone :</strong> 01 23 45 67 89<br>
                    ✉️ <strong>Email :</strong> formations@agence-imp.com
                </p>
                
                <p style='margin-top: 30px;'>À très bientôt,</p>
                <p><strong>L'équipe IMP Formations</strong></p>
            </div>
            <div class='footer'>
                <p>© " . date('Y') . " Agence IMP - Tous droits réservés</p>
                <p style='font-size: 10px; color: #999;'>Vous recevez cet email car vous avez demandé une plaquette de formation sur notre site web.</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $mail->Body = $emailBody;
    $mail->AltBody = "Bonjour $prenom $nom,\n\nMerci de votre intérêt pour notre formation : $module_title\n\nVous trouverez en pièce jointe la plaquette détaillée.\n\nCordialement,\nL'équipe IMP Formations";
    
    // Envoyer l'email
    if (!$mail->send()) {
        throw new Exception('Erreur lors de l\'envoi de l\'email : ' . $mail->ErrorInfo);
    }
    
    // Réponse de succès
    echo json_encode([
        'success' => true,
        'message' => 'Plaquette envoyée avec succès ! Consultez votre boîte email.'
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erreur : ' . $e->getMessage()
    ]);
}
?>