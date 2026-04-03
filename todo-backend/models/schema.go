package models

import (
	"time"
)

// Todo Table
type Todo struct {
	ID        uint      `gorm:"primaryKey" json:"id"`
	Task      string    `json:"task"`
	Completed bool      `json:"completed"`
	CreatedAt time.Time `json:"created_at"` // เพิ่มเพื่อเก็บเวลาสร้าง (GORM จะจัดการให้เอง)
}

// Category Table (ถ้ามี)
type Category struct {
	ID   uint   `gorm:"primaryKey" json:"id"`
	Name string `json:"name"`
}

// User Table (ตัวอย่างสำหรับอนาคต)
type User struct {
	ID       uint   `gorm:"primaryKey" json:"id"`
	Username string `gorm:"unique" json:"username"`
	Password string `json:"-"` // "-" คือไม่ส่งฟิลด์นี้ออกไปใน JSON เพื่อความปลอดภัย
}
