// Copy into the no-NIC guest test supervisor when running the configuration matrix.
package main

func capabilityFixtureEnvironment(name string) ([]string, bool) {
	var env []string
	switch name {
	case "caps-default":
	case "caps-gemini":
		env = []string{"GEMINI_OAUTH_CLIENT_ID=capability-fixture", "GEMINI_OAUTH_CLIENT_SECRET=local-test-value"}
	case "caps-grok":
		env = []string{"GATEWAY_GROK_PASSWORD_AUTH_ENABLED=true"}
	case "caps-both":
		env = []string{"GEMINI_OAUTH_CLIENT_ID=capability-fixture", "GEMINI_OAUTH_CLIENT_SECRET=local-test-value", "GATEWAY_GROK_PASSWORD_AUTH_ENABLED=true"}
	default:
		return nil, false
	}
	return env, true
}
