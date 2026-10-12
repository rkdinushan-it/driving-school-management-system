# DriveXpert Academy — Driving School Management System

A full-stack web application built with **Java**, **Spring Boot 3**, **Spring Data JPA**, **Thymeleaf**, and **MySQL** to manage student registrations, FIFO theory/practical lesson queues, instructor sorting, vehicle assignments, and online fee payments.

## Key Features

- **Student & Client Registration (`/register`)** — Register and manage student profiles with active status tracking (`#STU-1`, `#STU-2`, etc.).
- **FIFO Lesson Queue (`/queue`, `/lesson/queue`)** — Persistent lesson queue supporting theory and practical lesson booking, viewing, editing, cancellation, and sequential *Process Next* (FIFO) execution (`PENDING`, `PROCESSED`, `CANCELLED`).
- **Instructor Management & Bubble Sort (`/instructor`)** — Manage driving instructors with dynamic ascending/descending experience sorting (`GET /instructor/sorted?order=asc|desc`).
- **DriveXpert Pay (`/payment`)** — Integrated course fee payment module supporting NIC/phone verification, vehicle category selection, LKR fee calculation, and payment confirmation.
- **Admin Dashboard (`/admin`)** — Centralized management dashboard displaying registered clients, recent payment records, and administrative controls.

## Tech Stack

- **Language:** Java 17+
- **Framework:** Spring Boot 3.2.5 (Spring Web, Spring Data JPA, Spring DevTools)
- **Template Engine:** Thymeleaf, HTML5, CSS3
- **Database:** MySQL 8
- **Build Tool:** Apache Maven

## Setup & Run

1. Start MySQL on `localhost:3306` and verify `src/main/resources/application.properties`.
2. Run `mvn spring-boot:run` or `DrivingSchoolApplication.java`.
3. Open `http://localhost:8080/` in your browser.

## Author

**R.K. Dinushan** — [GitHub](https://github.com/rkdinushan-it) | [LinkedIn](https://www.linkedin.com/in/r-k-dinushan-424767413)
