package com.drivingschool;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/payment")
@CrossOrigin
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepo;

    //Create 

    @PostMapping("/add")
    public Payment addPayment(@RequestBody Payment payment) {
        payment.setDate(LocalDate.now());
        return paymentRepo.save(payment);
    }

    //Read
    @GetMapping("/all")
    public List<Payment> getAllPayments() {
        return paymentRepo.findAll();
    }

   //Delete
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deletePayment(@PathVariable Long id) {
        if (!paymentRepo.existsById(id)) {
            return ResponseEntity.notFound().build(); //
        }
        paymentRepo.deleteById(id);
        return ResponseEntity.ok("Payment Deleted!");
    }

    //Update 
    @PutMapping("/update/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable Long id, @RequestBody Payment newPayment) {
        return paymentRepo.findById(id)
                .map(payment -> {
                    payment.setClientName(newPayment.getClientName());
                    payment.setAmount(newPayment.getAmount());
                    payment.setMethod(newPayment.getMethod());
                    payment.setStatus(newPayment.getStatus());

                    return ResponseEntity.ok(paymentRepo.save(payment));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
