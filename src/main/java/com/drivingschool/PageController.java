package com.drivingschool;


import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PageController {

    // 1. Home Page (Index)
    @GetMapping("/")
    public String homePage() {
        return "index";
    }

    // 2. Instructor Management
    @GetMapping("/instructor")
    public String instructorPage() {
        return "contact";
    }

    // 3. Vehicle Management
    @GetMapping("/vehicle")
    public String vehiclePage() {
        return "vehicle";
    }

    // 4. Payment Management
    @GetMapping("/payment")
    public String paymentPage() {
        return "payment";
    }

    // 5. Registration Page
    @GetMapping("/register")
    public String registerPage() {
        return "register";
    }

    // 6. Feedback Page
    @GetMapping("/Feedback")
    public String FeedbackPage() {
        return "Feedback";
    }

    // 7. Course Details Page
    @GetMapping("/courses")
    public String coursePage() {
        return "courses";
    }

    // 8. Contact Us Page
    @GetMapping("/contact")
    public String contactPage() {
        return "contact";
    }

    // 9. Admin Dashboard
    @GetMapping("/admin")
    public String adminPage() {
        return "admin";
    }

    @GetMapping("/queue")
    public String queuePage() { return "queue"; }

    @GetMapping("/team")
    public String teamPage() { return "team"; }

    // 10. Booking Page
    @GetMapping("/booking")
    public String bookingPage() {
        return "booking";
    }
}