package com.drivingschool;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "*")
public class FeedbackController {

    @Autowired
    private FeedbackRepository repo;

    // Get all feedback
    @GetMapping
    public List<Feedback> getAllFeedback() {
        return repo.findAll();
    }

    // Add feedback
    @PostMapping
    public Feedback addFeedback(@RequestBody Feedback feedback) {
        return repo.save(feedback);
    }

    // Delete feedback
    @DeleteMapping("/{id}")
    public String deleteFeedback(@PathVariable Long id) {
        if(repo.existsById(id)) {
            repo.deleteById(id);
            return "Feedback deleted successfully";
        }
        return "Feedback not found";
    }
}