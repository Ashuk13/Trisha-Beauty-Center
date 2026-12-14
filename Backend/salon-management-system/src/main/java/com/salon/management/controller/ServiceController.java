
package com.salon.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.salon.management.entity.SalonService;
import com.salon.management.service.ServiceManager;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "http://localhost:5173")
public class ServiceController {

    private final ServiceManager serviceManager;

    public ServiceController(ServiceManager serviceManager) {
        this.serviceManager = serviceManager;
    }

    // Add Service
    @PostMapping
    public ResponseEntity<SalonService> addService(
            @RequestBody SalonService salonService) {

        SalonService savedService =
                serviceManager.addService(salonService);

        return ResponseEntity.status(201).body(savedService);
    }

    // Get All Services
    @GetMapping
    public List<SalonService> getAllServices() {
        return serviceManager.getAllServices();
    }

    // Get Service By ID
    @GetMapping("/{id}")
    public ResponseEntity<SalonService> getServiceById(
            @PathVariable int id) {

        return serviceManager.getServiceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update Service
    @PutMapping("/{id}")
    public ResponseEntity<SalonService> updateService(
            @PathVariable int id,
            @RequestBody SalonService salonService) {

        return serviceManager.updateService(id, salonService)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete Service
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteService(
            @PathVariable int id) {

        if (serviceManager.deleteService(id)) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}
