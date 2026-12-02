<?php
// TDK Cleaning Solutions - Form Processor v1.0
// Sends to BOTH Email and WhatsApp

// Enable debugging (disable when live)
error_reporting(0);
ini_set('display_errors', 0);

// Set content type to JSON
header('Content-Type: application/json');

// Check if form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect all form data
    $form_type = $_POST['form_type'] ?? 'quote_request';
    $name = htmlspecialchars(trim($_POST['name'] ?? ''));
    $phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
    $email = htmlspecialchars(trim($_POST['email'] ?? ''));
    $service = htmlspecialchars(trim($_POST['service'] ?? 'Not specified'));
    $property_size = htmlspecialchars(trim($_POST['property_size'] ?? 'Not specified'));
    $location = htmlspecialchars(trim($_POST['location'] ?? 'Not specified'));
    $preferred_date = htmlspecialchars(trim($_POST['preferred_date'] ?? 'Not specified'));
    $message = htmlspecialchars(trim($_POST['message'] ?? 'No additional message'));
    $source_page = $_POST['source_page'] ?? 'Contact Page';
    $consent = isset($_POST['consent']) ? 'Yes' : 'No';
    
    // Validation
    $errors = [];
    
    if (empty($name)) {
        $errors[] = 'Name is required';
    }
    
    if (empty($phone)) {
        $errors[] = 'Phone number is required';
    }
    
    if (!empty($errors)) {
        echo json_encode([
            'success' => false,
            'message' => 'Please fix the following errors:',
            'errors' => $errors
        ]);
        exit;
    }
    
    // Clean phone number (Uganda format)
    $phone = preg_replace('/[^0-9]/', '', $phone);
    if (strpos($phone, '256') === 0 && strlen($phone) == 12) {
        // Already in 256 format
    } elseif (strpos($phone, '0') === 0 && strlen($phone) == 10) {
        $phone = '256' . substr($phone, 1);
    } elseif (strlen($phone) == 9) {
        $phone = '256' . $phone;
    }
    
    // ========== 1. SEND EMAIL ==========
    $email_sent = sendEmailNotification([
        'form_type' => $form_type,
        'name' => $name,
        'phone' => $phone,
        'email' => $email,
        'service' => $service,
        'property_size' => $property_size,
        'location' => $location,
        'preferred_date' => $preferred_date,
        'message' => $message,
        'source_page' => $source_page,
        'consent' => $consent
    ]);
    
    // ========== 2. PREPARE WHATSAPP MESSAGE ==========
    $whatsapp_message = buildWhatsAppMessage([
        'form_type' => $form_type,
        'name' => $name,
        'phone' => $phone,
        'service' => $service,
        'property_size' => $property_size,
        'location' => $location,
        'preferred_date' => $preferred_date
    ]);
    
    // ========== 3. SEND AUTO-RESPONSE TO CUSTOMER ==========
    $auto_response_sent = false;
    if (!empty($email) && filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $auto_response_sent = sendAutoResponse($name, $email, $service);
    }
    
    // ========== 4. RESPONSE ==========
    if ($email_sent) {
        echo json_encode([
            'success' => true,
            'message' => 'Thank you! We\'ve received your request. We\'ll contact you within 2 hours.',
            'whatsapp_link' => "https://wa.me/256776991365?text=" . urlencode("Hi TDK Cleaning! I submitted a $service request. Name: $name, Phone: $phone"),
            'whatsapp_message' => $whatsapp_message
        ]);
    } else {
        // If email fails, provide direct WhatsApp link
        echo json_encode([
            'success' => true,
            'message' => 'Please message us directly on WhatsApp for faster response.',
            'whatsapp_link' => "https://wa.me/256776991365?text=" . urlencode($whatsapp_message),
            'whatsapp_message' => $whatsapp_message
        ]);
    }
    exit;
} else {
    // Not a POST request
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
    exit;
}

// ========== HELPER FUNCTIONS ==========

function sendEmailNotification($data) {
    $to = "info@tdkcleaningsolutions.com"; // Change to your actual email
    
    // For testing, you can use your personal email
    // $to = "your-email@gmail.com";
    
    $subject = "📋 New " . ucfirst(str_replace('_', ' ', $data['form_type'])) . " - TDK Cleaning";
    
    $email_body = "
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset='UTF-8'>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; background: #f9f9f9; border-radius: 10px; overflow: hidden; }
            .header { background: linear-gradient(135deg, #2563eb 0%, #16a34a 100%); color: white; padding: 30px 20px; text-align: center; }
            .content { padding: 30px; background: white; margin: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            .detail-row { margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid #eee; }
            .label { font-weight: bold; color: #2563eb; min-width: 150px; display: inline-block; }
            .action-box { background: #e8f4fd; padding: 20px; border-radius: 8px; margin-top: 25px; }
            .whatsapp-btn { background: #25D366; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; display: inline-block; margin-top: 10px; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>✨ NEW CUSTOMER REQUEST ✨</h1>
                <p>TDK Cleaning Solutions</p>
            </div>
            
            <div class='content'>
                <h2>Customer Details:</h2>
                
                <div class='detail-row'>
                    <span class='label'>Form Type:</span> " . ucfirst(str_replace('_', ' ', $data['form_type'])) . "
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Full Name:</span> {$data['name']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Phone Number:</span> 
                    <a href='tel:+{$data['phone']}'>+{$data['phone']}</a>
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Email:</span> " . (!empty($data['email']) ? "<a href='mailto:{$data['email']}'>{$data['email']}</a>" : "Not provided") . "
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Service Needed:</span> {$data['service']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Property Size:</span> {$data['property_size']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Location:</span> {$data['location']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Preferred Date:</span> {$data['preferred_date']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Message:</span><br>
                    {$data['message']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Consent Given:</span> {$data['consent']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Submitted From:</span> {$data['source_page']}
                </div>
                
                <div class='detail-row'>
                    <span class='label'>Submission Time:</span> " . date('j F Y, h:i A') . "
                </div>
                
                <div class='action-box'>
                    <h3>🚀 Quick Actions:</h3>
                    <p>
                        <a href='https://wa.me/{$data['phone']}' class='whatsapp-btn'>
                            📱 Reply via WhatsApp
                        </a>
                    </p>
                    <p>
                        <a href='tel:+{$data['phone']}' style='color: #2563eb; text-decoration: none;'>
                            📞 Call Customer: +{$data['phone']}
                        </a>
                    </p>
                </div>
            </div>
            
            <div class='footer'>
                <p>This email was automatically generated from your website contact form.</p>
                <p>TDK Cleaning Solutions | Kampala, Uganda | +256 776 991365</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: TDK Cleaning Website <mark@tdkcleaningsolutions.com>" . "\r\n";
    $headers .= "Reply-To: " . (!empty($data['email']) ? "{$data['name']} <{$data['email']}>" : "mark@tdkcleaningsolutions.com") . "\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    $headers .= "X-Priority: 1" . "\r\n";
    
    return mail($to, $subject, $email_body, $headers);
}

function buildWhatsAppMessage($data) {
    $message = "🚨 *NEW CUSTOMER REQUEST* 🚨\n\n";
    $message .= "📋 *Type:* " . ucfirst(str_replace('_', ' ', $data['form_type'])) . "\n";
    $message .= "👤 *Name:* {$data['name']}\n";
    $message .= "📞 *Phone:* +{$data['phone']}\n";
    $message .= "🏠 *Service:* {$data['service']}\n";
    $message .= "📏 *Property:* {$data['property_size']}\n";
    $message .= "📍 *Location:* {$data['location']}\n";
    $message .= "📅 *When:* {$data['preferred_date']}\n";
    $message .= "⏰ *Time:* " . date('h:i A') . "\n\n";
    $message .= "💬 *Quick Actions:*\n";
    $message .= "1. Call: +{$data['phone']}\n";
    $message .= "2. WhatsApp: https://wa.me/{$data['phone']}\n\n";
    $message .= "📍 *TDK Cleaning Solutions - Kampala*";
    
    return $message;
}

function sendAutoResponse($name, $email, $service) {
    $subject = "Thank You for Contacting TDK Cleaning Solutions!";
    
    $auto_response = "
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset='UTF-8'>
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; }
            .header { background: #2563eb; color: white; padding: 20px; text-align: center; }
            .content { padding: 30px; background: #f9f9f9; }
            .whatsapp-cta { background: #25D366; color: white; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0; }
            .footer { text-align: center; padding: 20px; color: #666; font-size: 14px; }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h2>TDK Cleaning Solutions</h2>
            </div>
            
            <div class='content'>
                <h3>Dear $name,</h3>
                
                <p>Thank you for your interest in our <strong>$service</strong> services!</p>
                
                <p>We have received your request and our team will contact you within <strong>2 hours</strong> during business hours (7 AM - 7 PM, Monday-Saturday).</p>
                
                <div class='whatsapp-cta'>
                    <h4>📱 For Faster Response:</h4>
                    <p>Message us directly on WhatsApp:</p>
                    <p><strong>+256 776 991365</strong></p>
                </div>
                
                <p><strong>What happens next?</strong></p>
                <ol>
                    <li>Our manager will call you to confirm details</li>
                    <li>We'll provide a customized quote</li>
                    <li>Schedule your first cleaning session</li>
                </ol>
                
                <p>Best regards,<br>
                <strong>The TDK Cleaning Team</strong><br>
                Kampala, Uganda</p>
            </div>
            
            <div class='footer'>
                <p>TDK Cleaning Solutions | Professional Home & Housekeeping Services</p>
                <p>Phone: +256 776 991365 | Email: info@tdkcleaningsolutions.com</p>
            </div>
        </div>
    </body>
    </html>
    ";
    
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: TDK Cleaning Solutions <info@tdkcleaningsolutions.com>" . "\r\n";
    $headers .= "Reply-To: info@tdkcleaningsolutions.com" . "\r\n";
    
    return mail($email, $subject, $auto_response, $headers);
}
?>