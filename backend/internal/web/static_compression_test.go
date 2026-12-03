//go:build embed || unit

package web

import (
	"compress/gzip"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"testing/fstest"

	"github.com/stretchr/testify/require"
)

func TestStaticAssetRepresentations(t *testing.T) {
	content := []byte("export const title = 'example';")
	files := http.FileServer(http.FS(fstest.MapFS{"view.js": {Data: content}}))
	for _, tc := range []struct {
		name, method, encoding, span string
		wantStatus                   int
		compressed                   bool
	}{
		{"default", "GET", "", "", 200, false},
		{"gzip offered", "GET", "br, GZIP;q=0.3", "", 200, true},
		{"first gzip entry wins", "GET", "gzip;q=0, gzip", "", 200, false},
		{"invalid quality retains default", "GET", "gzip;q=bad", "", 200, true},
		{"first quality wins", "GET", "gzip; q=1; q=0", "", 200, true},
		{"wildcard only", "GET", "*", "", 200, false},
		{"head", "HEAD", "gzip", "", 200, false},
		{"range", "GET", "gzip", "bytes=0-5", 206, false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			r := httptest.NewRequest(tc.method, "/view.js", nil)
			r.Header.Set("Accept-Encoding", tc.encoding)
			r.Header.Set("Range", tc.span)
			w := httptest.NewRecorder()
			serveStaticFile(w, r, files, "view.js")
			require.Equal(t, tc.wantStatus, w.Code)
			if tc.compressed {
				require.Equal(t, "gzip", w.Header().Get("Content-Encoding"))
				require.Equal(t, "Accept-Encoding", w.Header().Get("Vary"))
				require.Empty(t, w.Header().Get("Content-Length"))
				z, err := gzip.NewReader(w.Body)
				require.NoError(t, err)
				got, err := io.ReadAll(z)
				require.NoError(t, err)
				require.NoError(t, z.Close())
				require.Equal(t, content, got)
				return
			}
			require.Empty(t, w.Header().Get("Content-Encoding"))
			require.Empty(t, w.Header().Get("Vary"))
			switch {
			case tc.method == http.MethodHead:
				require.Empty(t, w.Body.Bytes())
			case tc.span != "":
				require.Equal(t, "export", w.Body.String())
			default:
				require.Equal(t, content, w.Body.Bytes())
			}
		})
	}
}

func TestStaticAssetCompressionTypes(t *testing.T) {
	for _, ext := range strings.Fields("css csv html js json map svg txt xml") {
		require.True(t, isCompressibleStaticAsset("path/view."+strings.ToUpper(ext)))
	}
	for _, ext := range strings.Fields("png woff2 mjs jpeg ico zip") {
		require.False(t, isCompressibleStaticAsset("path/view."+ext))
	}
}
