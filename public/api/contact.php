<?php
/**
 * Truvizon enquiry endpoint (PHP, for static hosting).
 *
 * Settings live in a file OUTSIDE public_html so they never reach Git or the browser:
 *   /home/<user>/domains/<domain>/truvizon-config.php
 *   <?php return ['to' => 'hello@truvizon.com', 'from' => 'website@truvizon.com'];
 * Without it, enquiries are appended to truvizon-enquiries.log in that same private folder.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(405, ['ok' => false, 'error' => 'Method not allowed.']);

$privateDir = dirname(__DIR__, 2); // one level above public_html

// Rate limit: 5 enquiries per IP per 10 minutes.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/tvz_rl_' . md5($ip);
$hits = array_filter(json_decode(@file_get_contents($rlFile) ?: '[]', true) ?: [], fn($t) => $t > time() - 600);
if (count($hits) >= 5) respond(429, ['ok' => false, 'error' => 'Too many requests. Please try again in a few minutes.']);
$hits[] = time();
@file_put_contents($rlFile, json_encode(array_values($hits)));

$raw = file_get_contents('php://input');
if (strlen($raw) > 20000) respond(413, ['ok' => false, 'error' => 'Request too large.']);
$d = json_decode($raw, true);
if (!is_array($d)) respond(400, ['ok' => false, 'error' => 'Invalid request.']);

// Spam: honeypot filled, or submitted under 3 seconds after the form opened. Pretend success.
$startedAt = isset($d['startedAt']) ? (int) $d['startedAt'] : 0;
if (!empty($d['website']) || ($startedAt > 0 && (microtime(true) * 1000 - $startedAt) < 3000)) respond(200, ['ok' => true]);

$str = fn($k, $max = 200) => is_string($d[$k] ?? null) ? trim(mb_substr($d[$k], 0, $max)) : '';
$budgets = ['₹20,000–₹35,000', '₹35,000–₹50,000', '₹50,000–₹1,00,000', '₹1,00,000+', 'Not sure yet'];
$servicesAllowed = ['Social Media Marketing', 'Performance Marketing', 'Website Design & Development', 'SEO & Local SEO', 'Content & Video Production', 'Branding & Creative Design'];
$industries = ['Healthcare & Wellness', 'Real Estate', 'Hospitality', 'Architecture & Interiors', 'Manufacturing', 'Professional Services', 'Lifestyle / Retail', 'Other'];

$f = [
    'Name' => $str('fullName', 80),
    'Business' => $str('businessName', 120),
    'Phone' => $str('phone', 20),
    'Email' => $str('email', 160),
    'Industry' => $str('industry', 60),
    'Services' => implode(', ', array_values(array_intersect(is_array($d['services'] ?? null) ? $d['services'] : [], $servicesAllowed))),
    'Monthly budget' => $str('budget', 40),
    'Goals' => $str('goals', 2000),
];

$valid = mb_strlen($f['Name']) >= 2 && mb_strlen($f['Business']) >= 2
    && preg_match('/^[+]?[\d\s-]{8,16}$/', $f['Phone'])
    && filter_var($f['Email'], FILTER_VALIDATE_EMAIL)
    && in_array($f['Industry'], $industries, true)
    && $f['Services'] !== ''
    && in_array($f['Monthly budget'], $budgets, true)
    && mb_strlen($f['Goals']) >= 10;
if (!$valid) respond(422, ['ok' => false, 'error' => 'Please check the highlighted fields.']);

$text = "New enquiry from the Truvizon website\n\n";
foreach ($f as $k => $v) $text .= str_pad($k . ':', 16) . str_replace(["\r"], '', $v) . "\n";

$configFile = $privateDir . '/truvizon-config.php';
$config = is_file($configFile) ? (include $configFile) : null;

if (!is_array($config) || empty($config['to'])) {
    @file_put_contents($privateDir . '/truvizon-enquiries.log', '[' . date('c') . "]\n" . $text . "\n", FILE_APPEND | LOCK_EX);
    respond(200, ['ok' => true]);
}

$host = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
$from = $config['from'] ?? ('website@' . preg_replace('/^www\./', '', $host));
$subject = '=?UTF-8?B?' . base64_encode('New enquiry: ' . $f['Business'] . ' (' . $f['Monthly budget'] . ')') . '?=';
$headers = implode("\r\n", [
    'From: Truvizon Website <' . $from . '>',
    'Reply-To: ' . $f['Email'],
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
]);

$sent = @mail($config['to'], $subject, $text, $headers, '-f' . $from);
@file_put_contents($privateDir . '/truvizon-enquiries.log', '[' . date('c') . ($sent ? '' : ' MAIL FAILED') . "]\n" . $text . "\n", FILE_APPEND | LOCK_EX);

if (!$sent) respond(502, ['ok' => false, 'error' => "We couldn't send your message right now. Please try again or reach us on WhatsApp."]);
respond(200, ['ok' => true]);
