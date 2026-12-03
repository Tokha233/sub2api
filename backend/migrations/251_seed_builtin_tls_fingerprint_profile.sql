-- Ensure the TLS profile page always has one shipped profile that can be
-- inspected and cloned. Preserve an administrator-selected custom default:
-- the built-in becomes default only when no default exists yet.
INSERT INTO tls_fingerprint_profiles (
    name,
    description,
    enable_grease,
    is_builtin,
    is_default,
    ja3,
    cipher_suites,
    curves,
    point_formats,
    signature_algorithms,
    alpn_protocols,
    supported_versions,
    key_share_groups,
    psk_modes,
    extensions
)
SELECT
    'Claude Code Node.js 24',
    'Built-in Claude Code / Node.js 24.x TLS fingerprint',
    FALSE,
    TRUE,
    NOT EXISTS (
        SELECT 1
        FROM tls_fingerprint_profiles
        WHERE is_default = TRUE
    ),
    '62fb03219958e54ecb685da97b4d935d',
    '[4865,4866,4867,49195,49199,49196,49200,52393,52392,49161,49171,49162,49172,156,157,47,53]'::jsonb,
    '[29,23,24]'::jsonb,
    '[0]'::jsonb,
    '[1027,2052,1025,1283,2053,1281,2054,1537,513]'::jsonb,
    '["http/1.1"]'::jsonb,
    '[772,771]'::jsonb,
    '[29]'::jsonb,
    '[1]'::jsonb,
    '[0,23,65281,10,11,35,16,5,13,18,51,45,43,21,41]'::jsonb
WHERE NOT EXISTS (
    SELECT 1
    FROM tls_fingerprint_profiles
    WHERE is_builtin = TRUE
);
