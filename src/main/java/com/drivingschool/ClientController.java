package com.drivingschool;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/client")
@CrossOrigin
public class ClientController {

    @Autowired
    private ClientRepository clientRepo;

    //  Register client
    @PostMapping("/register")
    public Client registerClient(@RequestBody Client client) {
        return clientRepo.save(client);
    }

    //  Get all clients
    @GetMapping("/all")
    public List<Client> getAllClients() {
        return clientRepo.findAll();
    }

    //  Get client by ID
    @GetMapping("/{id}")
    public Client getClientById(@PathVariable Long id) {
        return clientRepo.findById(id).orElse(null);
    }

    //  Delete client
    @DeleteMapping("/delete/{id}")
    public String deleteClient(@PathVariable Long id) {
        clientRepo.deleteById(id);
        return "Client deleted!";
    }
}
