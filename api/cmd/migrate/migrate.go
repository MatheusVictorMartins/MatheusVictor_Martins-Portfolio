package main

import (
	"os"

	"github.com/MatheusVictorMartins/mv_m_portfolio/config"
	"github.com/MatheusVictorMartins/mv_m_portfolio/database"
	"github.com/MatheusVictorMartins/mv_m_portfolio/models"
)

func main() {
	config.LoadEnv()
	database.ConectDB(os.Getenv("DB_STRING_SESSION_POOLER"))
	database.DB.AutoMigrate(&models.Project{})
}
