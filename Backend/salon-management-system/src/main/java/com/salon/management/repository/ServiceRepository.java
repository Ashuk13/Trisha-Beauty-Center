
package com.salon.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.salon.management.entity.SalonService;

public interface ServiceRepository
        extends JpaRepository<SalonService, Integer> {

}
