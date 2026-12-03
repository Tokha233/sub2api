// Field layouts and tags reconstructed from the deployed amd64 Go type metadata.
package repository

import (
	sql "database/sql"
)

type accountLifecycleRepository struct {
	db *sql.DB
}

type opsHTTPPayloadRow struct {
	headers          sql.NullString
	body             sql.NullString
	headersTruncated sql.NullBool
	bodyTruncated    sql.NullBool
	binaryOmitted    sql.NullBool
}
