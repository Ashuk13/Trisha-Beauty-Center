
package com.salon.management.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.salon.management.entity.SalonService;
import com.salon.management.repository.ServiceRepository;

@Service
public class ServiceManager {

    private final ServiceRepository serviceRepository;

    public ServiceManager(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    // Add Service
    public SalonService addService(SalonService service) {
        return serviceRepository.save(service);
    }

    // Get All Services
    public List<SalonService> getAllServices() {
        return serviceRepository.findAll();
    }

    // Get Service By ID
    public Optional<SalonService> getServiceById(int id) {
        return serviceRepository.findById(id);
    }

    // Update Service
    public Optional<SalonService> updateService(int id, SalonService updatedService) {

        return serviceRepository.findById(id).map(service -> {
            service.setServiceName(updatedService.getServiceName());
            service.setPrice(updatedService.getPrice());
            service.setDuration(updatedService.getDuration());

            return serviceRepository.save(service);
        });
    }

    // Delete Service
    public boolean deleteService(int id) {

        if (!serviceRepository.existsById(id)) {
            return false;
        }

        serviceRepository.deleteById(id);
        return true;
    }
}
