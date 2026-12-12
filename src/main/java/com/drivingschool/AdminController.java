package com.drivingschool;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;



@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    @Autowired
    private AdminRepository adminRepo;

    @Autowired
    private VehicleRepository vehicleRepo;

    @Autowired
    private ClientRepository clientRepo;

    @Autowired
    private PaymentRepository paymentRepo;

    @Autowired
    private FeedbackRepository feedbackRepo;

    // ---------- ADMIN ----------
    @PostMapping("/add")
    public ResponseEntity<Admin> addAdmin(@RequestBody Admin admin) {
        return ResponseEntity.ok(adminRepo.save(admin));
    }

    @GetMapping("/all")
    public List<Admin> getAllAdmins() {
        return adminRepo.findAll();
    }

    // ---------- VEHICLE ----------
    @PostMapping("/vehicle/add")
    public Vehicle addVehicle(@RequestBody Vehicle vehicle) {
        return vehicleRepo.save(vehicle);
    }

    @GetMapping("/vehicle/all")
    public List<Vehicle> getAllVehicles() {
        return vehicleRepo.findAll();
    }

    @DeleteMapping("/vehicle/delete/{id}")
    public ResponseEntity<String> deleteVehicle(@PathVariable Long id) {
        if (!vehicleRepo.existsById(id)) {
            return ResponseEntity.badRequest().body("Vehicle not found");
        }
        vehicleRepo.deleteById(id);
        return ResponseEntity.ok("Vehicle deleted successfully");
    }

    // ---------- CLIENT ----------
    @GetMapping("/client/all")
    public List<Client> getAllClients() {
        return clientRepo.findAll();
    }

    @DeleteMapping("/client/delete/{id}")
    public ResponseEntity<String> deleteClient(@PathVariable Long id) {
        if (!clientRepo.existsById(id)) {
            return ResponseEntity.badRequest().body("Client not found");
        }
        clientRepo.deleteById(id);
        return ResponseEntity.ok("Client deleted successfully");
    }

    // ---------- PAYMENT ----------
    @GetMapping("/payment/all")
    public List<Payment> getAllPayments() {
        return paymentRepo.findAll();
    }

    @PostMapping("/payment/add")
    public Payment addPayment(@RequestBody Payment payment) {
        return paymentRepo.save(payment);
    }

    @DeleteMapping("/payment/delete/{id}")
    public ResponseEntity<String> deletePayment(@PathVariable Long id) {
        if (!paymentRepo.existsById(id)) {
            return ResponseEntity.badRequest().body("Payment not found");
        }
        paymentRepo.deleteById(id);
        return ResponseEntity.ok("Payment deleted successfully");
    }

    // ---------- FEEDBACK ----------
    @GetMapping("/feedback/all")
    public List<Feedback> getAllFeedback() {
        return feedbackRepo.findAll();
    }

    @DeleteMapping("/feedback/delete/{id}")
    public ResponseEntity<String> deleteFeedback(@PathVariable Long id) {
        if (!feedbackRepo.existsById(id)) {
            return ResponseEntity.badRequest().body("Feedback not found");
        }
        feedbackRepo.deleteById(id);
        return ResponseEntity.ok("Feedback deleted successfully");
    }
}