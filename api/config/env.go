package config

import (
	"log"

	"github.com/joho/godotenv"
)

// Find and load the .env file
func LoadEnv() {
	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error: .env file not found or something went wrong. Check: ", err)
	}
}
