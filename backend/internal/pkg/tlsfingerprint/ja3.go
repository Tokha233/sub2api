package tlsfingerprint

import (
	"crypto/md5"
	"encoding/hex"
	"strconv"
	"strings"
)

// JA3 defaults. These mirror the effective ClientHello values used when a
// TLSFingerprintProfile leaves a field empty. The default extension order is
// the observed Node.js 24.x wire order without the GREASE bookends.
var (
	ja3DefaultCipherSuites = []uint16{
		0x1301, 0x1302, 0x1303,
		0xc02b, 0xc02f, 0xc02c, 0xc030,
		0xcca9, 0xcca8,
		0xc009, 0xc013, 0xc00a, 0xc014,
		0x009c, 0x009d,
		0x002f, 0x0035,
	}

	ja3DefaultExtensions = []uint16{
		0,     // server_name
		23,    // extended_master_secret
		65281, // renegotiation_info
		10,    // supported_groups
		11,    // ec_point_formats
		35,    // session_ticket
		16,    // alpn
		5,     // status_request
		13,    // signature_algorithms
		18,    // signed_certificate_timestamp
		51,    // key_share
		45,    // psk_key_exchange_modes
		43,    // supported_versions
		21,    // padding
		41,    // pre_shared_key
	}

	ja3DefaultCurves = []uint16{29, 23, 24}

	ja3DefaultPointFormats = []uint16{0}
)

// JA3Hash computes the JA3 (MD5) hash of the effective ClientHello parameters
// for the given profile. Empty slice fields fall back to the built-in
// defaults, matching the behavior used when dialing with the same profile.
func JA3Hash(profile *Profile) string {
	cipherSuites := ja3DefaultCipherSuites
	extensions := ja3DefaultExtensions
	curves := ja3DefaultCurves
	pointFormats := ja3DefaultPointFormats

	if profile != nil {
		if len(profile.CipherSuites) > 0 {
			cipherSuites = profile.CipherSuites
		}
		if len(profile.Extensions) > 0 {
			extensions = profile.Extensions
		}
		if len(profile.Curves) > 0 {
			curves = profile.Curves
		}
		if len(profile.PointFormats) > 0 {
			pointFormats = profile.PointFormats
		}
	}

	raw := strings.Join([]string{
		"771",
		joinJA3Values(cipherSuites),
		joinJA3Values(extensions),
		joinJA3Values(curves),
		joinJA3Values(pointFormats),
	}, ",")

	sum := md5.Sum([]byte(raw))
	return hex.EncodeToString(sum[:])
}

// joinJA3Values renders an ID list as JA3 does: decimal values joined with
// "-", with GREASE placeholder values omitted.
func joinJA3Values(values []uint16) string {
	parts := make([]string, 0, len(values))
	for _, v := range values {
		if isGREASEValue(v) {
			continue
		}
		parts = append(parts, strconv.FormatUint(uint64(v), 10))
	}
	return strings.Join(parts, "-")
}
