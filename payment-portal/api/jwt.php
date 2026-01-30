<?php

function jwt_encode($payload, $secret = "secret123") {
    $header = base64_encode(json_encode(["alg" => "HS256", "typ" => "JWT"]));
    $payload = base64_encode(json_encode($payload));
    $signature = hash_hmac("sha256", "$header.$payload", $secret);
    return "$header.$payload.$signature";
}

function jwt_decode($token, $secret = "secret123") {
    $parts = explode('.', $token);
    if (count($parts) != 3) return false;

    list($header, $payload, $signature) = $parts;
    $verify = hash_hmac("sha256", "$header.$payload", $secret);

    if ($signature !== $verify) return false;

    return json_decode(base64_decode($payload), true);
}
?>
