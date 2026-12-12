package com.drivingschool;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicle")
@CrossOrigin
public class VehicleController {

    @Autowired
    private VehicleRepository vehicleRepo;

    //  Add Vehicle
    @PostMapping("/add")
    public Vehicle addVehicle(@RequestBody Vehicle vehicle) {
        return vehicleRepo.save(vehicle);
    }

    //  Get All Vehicles
    @GetMapping("/all")
    public List<Vehicle> getAllVehicles() {
        return vehicleRepo.findAll();
    }

    //  Delete Vehicle
    @DeleteMapping("/delete/{id}")
    public String deleteVehicle(@PathVariable Long id) {
        vehicleRepo.deleteById(id);
        return "Vehicle deleted successfully";
    }
}
