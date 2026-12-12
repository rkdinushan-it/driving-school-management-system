package com.drivingschool;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;

/** FIFO queue: earliest pending lesson request (lowest auto-generated ID) is processed first. */
@RestController
@RequestMapping("/lesson/queue")
public class LessonQueueController {
    private final LessonRepository repository;
    public LessonQueueController(LessonRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Lesson> pending() {
        List<Lesson> lessons = new ArrayList<>(repository.findAll());
        lessons.removeIf(l -> !"PENDING".equals(l.getQueueStatus()));
        lessons.sort(Comparator.comparingInt(Lesson::getId));
        return lessons;
    }

    @PostMapping("/enqueue")
    public Lesson enqueue(@RequestBody Lesson lesson) {
        lesson.setId(0);
        lesson.setQueueStatus("PENDING");
        return repository.save(lesson);
    }

    @PutMapping("/{id}")
    public Lesson update(@PathVariable int id, @RequestBody Lesson updated) {
        Lesson lesson = repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        if (!"PENDING".equals(lesson.getQueueStatus())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Only pending requests can be updated");
        lesson.setClientName(updated.getClientName());
        lesson.setInstructorName(updated.getInstructorName());
        lesson.setLessonDate(updated.getLessonDate());
        lesson.setLessonTime(updated.getLessonTime());
        lesson.setVehicleType(updated.getVehicleType());
        return repository.save(lesson);
    }

    @PostMapping("/process")
    public synchronized Lesson processNext() {
        List<Lesson> queue = pending();
        if (queue.isEmpty()) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Queue is empty");
        Lesson next = queue.get(0);
        next.setQueueStatus("PROCESSED");
        return repository.save(next);
    }

    @PostMapping("/{id}/cancel")
    public Lesson cancel(@PathVariable int id) {
        Lesson lesson = repository.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
        if (!"PENDING".equals(lesson.getQueueStatus())) throw new ResponseStatusException(HttpStatus.CONFLICT, "Only pending requests can be cancelled");
        lesson.setQueueStatus("CANCELLED");
        return repository.save(lesson);
    }
}
