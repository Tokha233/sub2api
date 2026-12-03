//go:build embed || unit

package web

import (
	"compress/gzip"
	"net/http"
	"path"
	"strconv"
	"strings"
)

func acceptsGzip(r *http.Request) bool {
	if r.Method == http.MethodHead || r.Header.Get("Range") != "" {
		return false
	}
	for entry := range strings.SplitSeq(r.Header.Get("Accept-Encoding"), ",") {
		name, parameters, _ := strings.Cut(entry, ";")
		if !strings.EqualFold(strings.TrimSpace(name), "gzip") {
			continue
		}
		for parameter := range strings.SplitSeq(parameters, ";") {
			key, value, ok := strings.Cut(parameter, "=")
			if ok && strings.EqualFold(strings.TrimSpace(key), "q") {
				quality, err := strconv.ParseFloat(strings.TrimSpace(value), 64)
				return err != nil || quality > 0
			}
		}
		return true
	}
	return false
}

func isCompressibleStaticAsset(name string) bool {
	switch strings.ToLower(path.Ext(name)) {
	case ".css", ".csv", ".html", ".js", ".json", ".map", ".svg", ".txt", ".xml":
		return true
	}
	return false
}

type gzipStaticResponseWriter struct {
	http.ResponseWriter
	compressor  *gzip.Writer
	wroteHeader bool
}

func (w *gzipStaticResponseWriter) WriteHeader(status int) {
	if w.wroteHeader {
		return
	}
	w.wroteHeader = true
	if status == http.StatusOK {
		w.Header().Del("Content-Length")
		w.Header().Set("Content-Encoding", "gzip")
		w.Header().Add("Vary", "Accept-Encoding")
		w.compressor = gzip.NewWriter(w.ResponseWriter)
	}
	w.ResponseWriter.WriteHeader(status)
}

func (w *gzipStaticResponseWriter) Write(data []byte) (int, error) {
	if !w.wroteHeader {
		w.WriteHeader(http.StatusOK)
	}
	if w.compressor != nil {
		return w.compressor.Write(data)
	}
	return w.ResponseWriter.Write(data)
}

func serveStaticFile(w http.ResponseWriter, r *http.Request, files http.Handler, name string) {
	if !acceptsGzip(r) || !isCompressibleStaticAsset(name) {
		files.ServeHTTP(w, r)
		return
	}
	encoded := &gzipStaticResponseWriter{ResponseWriter: w}
	defer func() {
		if encoded.compressor != nil {
			_ = encoded.compressor.Close()
		}
	}()
	files.ServeHTTP(encoded, r)
}
