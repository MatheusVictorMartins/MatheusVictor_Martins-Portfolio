package routes

import "github.com/gin-gonic/gin"

func HandleRequests() {
	router := gin.Default()
	router.Run(":8000")
}
