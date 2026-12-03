package timezone

import (
	"fmt"
	"strings"
	"time"
)

// ParseTimeBoundInUserLocation reports whether the input contained a time of day.
func ParseTimeBoundInUserLocation(value, userTZ string) (time.Time, bool, error) {
	value = strings.TrimSpace(value)
	if date, err := ParseInUserLocation(time.DateOnly, value, userTZ); err == nil {
		return date, false, nil
	}
	for _, layout := range []string{time.RFC3339Nano, "2006-01-02T15:04:05", "2006-01-02T15:04"} {
		if instant, err := ParseInUserLocation(layout, value, userTZ); err == nil {
			return instant, true, nil
		}
	}
	return time.Time{}, false, fmt.Errorf("invalid time bound %q", value)
}
