
package com.salon.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.salon.management.entity.Customer;

public interface CustomerRepository extends JpaRepository<Customer, Integer> {

}
