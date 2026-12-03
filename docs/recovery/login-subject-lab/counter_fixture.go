// This helper belongs to the isolated test guest. It only addresses its synthetic member.
package main

import (
	"crypto/sha256"
	"fmt"
	"os/exec"
	"strconv"
	"strings"
)

const subjectFixtureEmail = "login-limit-member@example.test"

func fixtureLoginSubject(action string, port int) (string, error) {
	key := fmt.Sprintf("rate_limit:auth-login-subject:sha256:%x", sha256.Sum256([]byte(subjectFixtureEmail)))
	args := []string{"--raw", "-n", strconv.Itoa(port - 8081)}
	switch action {
	case "login-subject-read":
		args = append(args, "GET", key)
	case "login-subject-ttl":
		args = append(args, "PTTL", key)
	case "login-subject-near-limit":
		args = append(args, "SET", key, "9", "EX", "8")
	default:
		return "", fmt.Errorf("unknown subject fixture")
	}
	out, err := exec.Command("redis-cli", args...).CombinedOutput()
	return strings.TrimSpace(string(out)), err
}
