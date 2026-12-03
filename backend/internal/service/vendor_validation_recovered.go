// Reconstructed from the production vendor validation functions.
package service

import (
	"fmt"
	"net/mail"
	"strings"
)

func normalizeVendorStatus(value string) (string, error) {
	value = strings.ToLower(strings.TrimSpace(value))
	if value != "active" && value != "suspended" {
		return "", fmt.Errorf("status must be active or suspended")
	}
	return value, nil
}

func normalizeVendorEmail(value string) (string, error) {
	value = strings.ToLower(strings.TrimSpace(value))
	if value == "" {
		return "", fmt.Errorf("email must be a valid email address")
	}
	address, err := mail.ParseAddress(value)
	if err != nil || address.Address != value || !strings.Contains(value, "@") {
		return "", fmt.Errorf("email must be a valid email address")
	}
	return value, nil
}
