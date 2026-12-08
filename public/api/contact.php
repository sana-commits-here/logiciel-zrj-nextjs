<?php
/**
 * Contact form endpoint (runs on the IONOS web space's PHP).
 *
 * Receives the form as JSON from components/sections/contact/ContactForm.tsx, checks it the same
 * way the form does, and emails it to TO_ADDRESS. The visitor's address is set as Reply-To, so
 * answering the email answers them.
 *
 * Replies { ok: true, mode: 'sent' } when the message was handed to the mail server, otherwise
 * { ok: false } with an error status, and the form shows the phone and email fallback.
 */

declare(strict_types=1);

// Where messages go.
const TO_ADDRESS = 'services@logicielzrj.com';
// The sender. IONOS only delivers mail sent from an address on one of your own domains.
const FROM_ADDRESS = 'website@logicielzrj.com';
const FROM_NAME = 'Logiciel ZRJ website';

const FIELDS = ['firstName', 'lastName', 'company', 'email', 'phone', 'subject', 'message'];
const MAX_LENGTH = 5000;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** One line of text: no line breaks (they could add email headers), trimmed and capped. */
function single_line(string $value): string
{
    return trim(preg_replace('/[\r\n\t]+/', ' ', $value) ?? '');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}

$raw = file_get_contents('php://input', false, null, 0, 64 * 1024);
$body = json_decode($raw === false ? '' : $raw, true);
if (!is_array($body)) {
    reply(400, ['ok' => false, 'error' => 'invalid']);
}

// Honeypot field: real visitors never fill it. Pretend it worked.
if (!empty($body['website'])) {
    reply(200, ['ok' => true, 'mode' => 'sent']);
}

$data = [];
foreach (FIELDS as $field) {
    $value = isset($body[$field]) && is_scalar($body[$field]) ? (string) $body[$field] : '';
    $value = trim(mb_substr($value, 0, MAX_LENGTH, 'UTF-8'));
    $data[$field] = $field === 'message' ? $value : single_line($value);
}

$emailOk = (bool) preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/', $data['email'])
    && filter_var($data['email'], FILTER_VALIDATE_EMAIL) !== false;
$phoneOk = $data['phone'] === '' || preg_match('/^[0-9+().\-\s]{7,}$/', $data['phone']);

if ($data['firstName'] === '' || $data['lastName'] === '' || $data['subject'] === '' || $data['message'] === '' || !$emailOk || !$phoneOk) {
    reply(422, ['ok' => false, 'error' => 'invalid']);
}

$name = $data['firstName'] . ' ' . $data['lastName'];
$reason = ucfirst(str_replace('-', ' ', $data['subject']));

$text = implode("\n", [
    'New message from the website contact form.',
    '',
    'Name:    ' . $name,
    'Company: ' . ($data['company'] !== '' ? $data['company'] : '-'),
    'Email:   ' . $data['email'],
    'Phone:   ' . ($data['phone'] !== '' ? $data['phone'] : '-'),
    'Reason:  ' . $reason,
    '',
    'Message:',
    $data['message'],
    '',
    '--',
    'Sent from ' . ($_SERVER['HTTP_HOST'] ?? 'the website') . ' on ' . gmdate('Y-m-d H:i') . ' UTC.',
    'Reply to this email to answer ' . $data['firstName'] . '.',
]);

$quotedName = str_replace(['"', '\\'], '', $name);
$headers = [
    'From: ' . mb_encode_mimeheader(FROM_NAME, 'UTF-8') . ' <' . FROM_ADDRESS . '>',
    'Reply-To: ' . mb_encode_mimeheader($quotedName, 'UTF-8') . ' <' . $data['email'] . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
$subject = mb_encode_mimeheader('Website: ' . $reason . ' - ' . $name, 'UTF-8');

$sent = mail(TO_ADDRESS, $subject, $text, implode("\r\n", $headers), '-f' . FROM_ADDRESS);

if (!$sent) {
    reply(502, ['ok' => false, 'error' => 'delivery']);
}
reply(200, ['ok' => true, 'mode' => 'sent']);
