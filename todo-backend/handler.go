package main

import (
	"encoding/json"
	"net/http"
	"strings"
	"todo-app/models"
)

func handleTodos(w http.ResponseWriter, r *http.Request) {
	if r.Method == "GET" {
		var todos []models.Todo
		DB.Find(&todos)
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(todos)
	} else if r.Method == "POST" {
		var newTodo models.Todo
		json.NewDecoder(r.Body).Decode(&newTodo)
		DB.Create(&newTodo)
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(newTodo)
	}
}

func handleTodoById(w http.ResponseWriter, r *http.Request) {
	id := strings.TrimPrefix(r.URL.Path, "/api/todos/")

	if id == "" {
		http.Error(w, "ID is required", http.StatusBadRequest)
		return
	}

	if r.Method == "DELETE" {
		DB.Delete(&models.Todo{}, id)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)

		json.NewEncoder(w).Encode(map[string]string{"message": "Deleted succesfully"})
		return
	}
}
