package models

import "gorm.io/gorm"

type Project struct {
	gorm.Model
	Name        string `json:"name"`
	Description string `json:"description"`
	ImgURL      string `json:"imgURL"`
	WebsiteURL  string `json:"websiteURL"`
	IsDeployed  bool   `json:"IsDeployed"`
}
