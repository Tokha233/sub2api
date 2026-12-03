package repository

import "strings"

// sqlDollarQuoteDelimiter recognizes the opening delimiter of a PostgreSQL dollar-quoted literal.
func sqlDollarQuoteDelimiter(s string, start int) (string, bool) {
	if start >= len(s) || s[start] != '$' {
		return "", false
	}
	i := start + 1
	if i < len(s) && s[i] == '$' {
		return s[start : i+1], true
	}
	letter := func(c byte) bool { return c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' || c == '_' }
	if i >= len(s) || !letter(s[i]) {
		return "", false
	}
	i++
	for i < len(s) && (letter(s[i]) || s[i] >= '0' && s[i] <= '9') {
		i++
	}
	if i < len(s) && s[i] == '$' {
		return s[start : i+1], true
	}
	return "", false
}

// stripSQLLiteralsAndComments isolates executable SQL before validating a migration's transaction mode.
func stripSQLLiteralsAndComments(s string) string {
	var out strings.Builder
	out.Grow(len(s))
	for i := 0; i < len(s); {
		switch {
		case s[i] == 0x27 || s[i] == '"':
			quote := s[i]
			out.WriteByte(' ')
			i++
			for i < len(s) {
				c := s[i]
				i++
				if c == quote {
					if i < len(s) && s[i] == quote {
						i++
						continue
					}
					break
				}
			}
		case strings.HasPrefix(s[i:], "--"):
			out.WriteByte(' ')
			i += 2
			for i < len(s) && s[i] != '\n' {
				i++
			}
		case strings.HasPrefix(s[i:], "/*"):
			out.WriteByte(' ')
			i += 2
			for i < len(s) && !strings.HasPrefix(s[i:], "*/") {
				if s[i] == '\n' {
					out.WriteByte('\n')
				}
				i++
			}
			if i < len(s) {
				i += 2
			}
		default:
			if s[i] == '$' {
				if delim, ok := sqlDollarQuoteDelimiter(s, i); ok {
					out.WriteByte(' ')
					i += len(delim)
					end := strings.Index(s[i:], delim)
					if end < 0 {
						i = len(s)
					} else {
						i += end + len(delim)
					}
					continue
				}
			}
			out.WriteByte(s[i])
			i++
		}
	}
	return out.String()
}
