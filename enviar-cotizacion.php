<?php
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Acceso no permitido");
}



$secretKey = "6LfW8m0sAAAAAECDRygzwMZO7MgtiY1oBdUALSFi";
$captcha = $_POST['g-recaptcha-response'] ?? '';

if (!$captcha) {
    die("Confirma que no eres un robot");
}

$verify = file_get_contents(
    "https://www.google.com/recaptcha/api/siteverify?secret=$secretKey&response=$captcha"
);

$response = json_decode($verify);

if (!$response->success) {
    die("Error de verificación reCAPTCHA");
}



function limpiar($dato) {
    return htmlspecialchars(trim($dato));
}

$nombres = limpiar($_POST['nombres'] ?? '');
$apellidos = limpiar($_POST['apellidos'] ?? '');
$tipo_persona = limpiar($_POST['tipo_persona'] ?? '');
$documento = limpiar($_POST['documento'] ?? '');
$telefono = limpiar($_POST['telefono'] ?? '');
$email = limpiar($_POST['email'] ?? '');
$motivo = limpiar($_POST['motivo'] ?? '');
$descripcion = limpiar($_POST['descripcion'] ?? '');
$empresa = limpiar($_POST['empresa'] ?? '');

/* ================== ARMAR MENSAJE ================== */

$mensajeEmpresa = '';

if ($tipo_persona === "Jurídica" && !empty($empresa)) {
    $mensajeEmpresa = "<b>Empresa:</b> $empresa<br>";
}

$to = "gerencia@georentalsas.com";
$subject = "Nueva solicitud de cotización";

$headers = "From: Cotizaciones GeoRental <no-reply@georentalsas.com>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";

$message = "
<h2>Nueva solicitud de cotización</h2>
<b>Nombres:</b> $nombres<br>
<b>Apellidos:</b> $apellidos<br>
<b>Tipo de persona:</b> $tipo_persona<br>
$mensajeEmpresa
<b>Cédula / NIT:</b> $documento<br>
<b>Teléfono:</b> $telefono<br>
<b>Email:</b> $email<br>
<b>Motivo:</b> $motivo<br><br>
<b>Descripción:</b><br>
$descripcion
";

/* ================== ENVIAR ================== */

if (mail($to, $subject, $message, $headers)) {
    header("Location: index.html?estado=ok");
} else {
    header("Location: index.html?estado=error");
}
exit;
?>
