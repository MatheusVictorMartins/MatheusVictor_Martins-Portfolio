package database

import (
	"log"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var (
	DB  *gorm.DB
	err error
)

func ConectDB(db_string string) {
	DB, err = gorm.Open(postgres.Open(db_string))
	if err != nil {
		log.Fatal("FATAL ERROR: Database connection error: ", err)
	}
}
