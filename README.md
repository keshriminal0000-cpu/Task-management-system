# Task Management System

A full-stack task management web application built with **Node.js**, **Express**, **MongoDB Atlas** (Mongoose), and **Vite + TypeScript**. It supports full CRUD operations with persistent cloud database storage, task filtering, and summary metrics.

---

## Features

- **Create, Read, Update, and Delete (CRUD)** tasks via a RESTful API (`/api/tasks`)
- **Persistent Storage** powered by MongoDB Atlas and Mongoose
- **Task Filtering & Summary Cards** to track task states (`ALL`, `PENDING`, `COMPLETED`)
- **Error Handling** with proper `400` (Bad Request) and `404` (Not Found) responses
- **Clean Documentation** tracked in [CODE0_LOG.md](./CODE0_LOG.md)

---

## Tech Stack

- **Backend:** Node.js, Express, Mongoose, MongoDB Atlas, dotenv
- **Frontend:** Vite, TypeScript, HTML, CSS
- **Version Control:** Git & GitHub

---

## Project Structure

```text
Task-management-system/
├── server/          # Node.js / Express backend API & MongoDB Atlas connection
│   ├── index.js     # Entry point and REST API routes
│   ├── Task.js      # Mongoose Task schema/model
│   ├── .env         # Environment variables (excluded from Git)
│   └── package.json
├── frontend/        # Vite + TypeScript frontend UI
│   ├── src/
│   │   ├── main.ts
│   │   └── style.css
│   ├── index.html
│   └── package.json
├── client/          # Additional client assets/folder
├── screenshots/     # Application screenshots
├── Code0_LOG.md     # Detailed task breakdown, verification steps & outcomes
└── README.md        # Project documentation
