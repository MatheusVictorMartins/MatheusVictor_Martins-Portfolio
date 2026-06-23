package main

import (
	"os"

	"github.com/MatheusVictorMartins/mv_m_portfolio/config"
	"github.com/MatheusVictorMartins/mv_m_portfolio/database"
	"github.com/MatheusVictorMartins/mv_m_portfolio/routes"
)

func main() {
	// Env config
	config.LoadEnv()
	database.ConectDB(os.Getenv("DB_STRING_TRANSACTION_POOLER"))
	routes.HandleRequests()

}
