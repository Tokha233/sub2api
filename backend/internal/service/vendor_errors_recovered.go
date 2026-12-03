package service

import "errors"

var (
	ErrVendorEmailAmbiguous = errors.New("vendor email identity is ambiguous")
	ErrVendorEmailExists    = errors.New("vendor email already exists")
)
