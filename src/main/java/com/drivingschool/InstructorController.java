package com.drivingschool;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/instructor")
@CrossOrigin
public class InstructorController {

    @Autowired
    private InstructorRepository instructorRepo;

    //Add Instructor
    @PostMapping("/add")
    public Instructor addInstructor(@RequestBody Instructor instructor) {
        return instructorRepo.save(instructor);
    }

    //Get All Instructors
    @GetMapping("/all")
    public List<Instructor> getAllInstructors() {
        return instructorRepo.findAll();
    }

    /** Bubble sort by numeric years of experience (ascending or descending). */
    @GetMapping("/sorted")
    public List<Instructor> sortedByExperience(@RequestParam(defaultValue = "desc") String order) {
        List<Instructor> list = new java.util.ArrayList<>(instructorRepo.findAll());
        boolean descending = !"asc".equalsIgnoreCase(order);
        for (int i = 0; i < list.size() - 1; i++) {
            boolean swapped = false;
            for (int j = 0; j < list.size() - i - 1; j++) {
                int left = years(list.get(j).getExperience());
                int right = years(list.get(j + 1).getExperience());
                if ((descending && left < right) || (!descending && left > right)) {
                    java.util.Collections.swap(list, j, j + 1);
                    swapped = true;
                }
            }
            if (!swapped) break;
        }
        return list;
    }

    private int years(String experience) {
        if (experience == null) return 0;
        java.util.regex.Matcher m = java.util.regex.Pattern.compile("\\d+").matcher(experience);
        return m.find() ? Integer.parseInt(m.group()) : 0;
    }

    //Get Instructor by ID
    @GetMapping("/{id}")
    public Instructor getInstructorById(@PathVariable Long id) {
        return instructorRepo.findById(id).orElse(null);
    }

    //Update Instructor
    @PutMapping("/update/{id}")
    public Instructor updateInstructor(@PathVariable Long id, @RequestBody Instructor updatedInstructor) {

        return instructorRepo.findById(id).map(instructor -> {
            instructor.setName(updatedInstructor.getName());
            instructor.setAge(updatedInstructor.getAge());
            instructor.setNic(updatedInstructor.getNic());
            instructor.setPhone(updatedInstructor.getPhone());
            instructor.setAddress(updatedInstructor.getAddress());
            instructor.setExperience(updatedInstructor.getExperience());
            instructor.setVehicleType(updatedInstructor.getVehicleType());
            return instructorRepo.save(instructor);
        }).orElse(null);
    }

    //Delete Instructor
    @DeleteMapping("/delete/{id}")
    public String deleteInstructor(@PathVariable Long id) {
        instructorRepo.deleteById(id);
        return "Instructor deleted successfully";
    }
}
