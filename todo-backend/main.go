package main

import (
	"fmt"
	"net/http"
	"todo-app/models"

	"github.com/rs/cors"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func initDB() {
	// ใส่ข้อมูลการเชื่อมต่อ Postgres ของคุณตรงนี้
	// ใช้ 127.0.0.1 เพื่อบังคับให้ต่อกับเครื่อง Windows ของคุณ
	dsn := "host=127.0.0.1 user=postgres password=admin dbname=db port=5433 sslmode=disable"
	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		panic("Failed to connect to database!")
	}

	// สร้าง Table อัตโนมัติจากโครงสร้าง Todo
	DB.AutoMigrate(
		&models.Todo{},
		&models.Category{},
		&models.User{},
	)
	
	fmt.Println("Database connection successful!")
}

func main() {
	initDB() // เรียกใช้ Database ตอนเริ่มโปรแกรม

	mux := http.NewServeMux()

	mux.HandleFunc("/api/todos", handleTodos)
	mux.HandleFunc("/api/todos/", handleTodoById)

	c := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:4200"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-type", "Authorization"},
		AllowCredentials: true,
		Debug:            true,
	})

	handler := c.Handler(mux)
	fmt.Println("Server running at http://localhost:8080")
	http.ListenAndServe(":8080", handler)
}
