package com.drivingschool;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "payments")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String clientName;
    private double amount;
    private String method;   // Cash / Card / Online
    private String status;   // Paid / Pending
    private LocalDate date;

    // Constructors
    public Payment() {}

    public Payment(String clientName, double amount, String method, String status, LocalDate date) {
        this.clientName = clientName;
        this.amount = amount;
        this.method = method;
        this.status = status;
        this.date = date;
    }

    // Getters & Setters
    public Long getId() { return id; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    public String getMethod() { return method; }
    public void setMethod(String method) { this.method = method; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
}
