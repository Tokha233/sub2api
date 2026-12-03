// Selected functions reconstructed from machine code. Field layout comes from runtime type metadata.
package service

import (
	"bytes"
	"strings"
	"unicode/utf8"
)

type opsPayloadCapturePart struct {
	headers          map[string][]string
	headersTruncated bool
	contentType      string
	body             bytes.Buffer
	bodyTruncated    bool
}

func appendOpsPayloadBytes(part *opsPayloadCapturePart, data []byte) {
	const limit = 65536
	remaining := limit - part.body.Len()
	if remaining <= 0 {
		part.bodyTruncated = true
		return
	}
	if len(data) > remaining {
		part.bodyTruncated = true
		data = data[:remaining]
	}
	part.body.Write(data)
}

func isOpsPayloadBinary(contentType string, data []byte) bool {
	mimeType := strings.ToLower(strings.TrimSpace(strings.Split(contentType, ";")[0]))
	if strings.HasPrefix(mimeType, "image/") || strings.HasPrefix(mimeType, "audio/") ||
		strings.HasPrefix(mimeType, "video/") || mimeType == "application/octet-stream" ||
		mimeType == "application/pdf" || strings.HasPrefix(mimeType, "multipart/") {
		return true
	}
	return !utf8.Valid(data) || bytes.IndexByte(data, 0) >= 0
}
