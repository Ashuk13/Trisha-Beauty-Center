
package com.salon.management.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.salon.management.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Integer> {

    boolean existsByBookingDateAndBookingTime(
        LocalDate bookingDate,
        LocalTime bookingTime
    );

    boolean existsByBookingDateAndBookingTimeAndBookingIdNot(
        LocalDate bookingDate,
        LocalTime bookingTime,
        int bookingId
    );

}
