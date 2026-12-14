
package com.salon.management.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.salon.management.entity.Customer;
import com.salon.management.repository.CustomerRepository;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    // Add Customer
    public Customer addCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    // Get All Customers
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // Get Customer By ID
    public Optional<Customer> getCustomerById(int id) {
        return customerRepository.findById(id);
    }

    // Update Customer
    public Optional<Customer> updateCustomer(int id, Customer updatedCustomer) {

        return customerRepository.findById(id).map(customer -> {
            customer.setCustomerName(updatedCustomer.getCustomerName());
            customer.setPhone(updatedCustomer.getPhone());
            customer.setEmail(updatedCustomer.getEmail());

            return customerRepository.save(customer);
        });
    }

    // Delete Customer
    public boolean deleteCustomer(int id) {

        if (!customerRepository.existsById(id)) {
            return false;
        }

        customerRepository.deleteById(id);
        return true;
    }
}
