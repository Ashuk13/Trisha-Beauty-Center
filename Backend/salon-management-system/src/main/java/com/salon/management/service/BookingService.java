
package com.salon.management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.salon.management.entity.Booking;
import com.salon.management.repository.BookingRepository;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;

    public BookingService(BookingRepository bookingRepository) {
        this.bookingRepository = bookingRepository;
    }

    // ADD BOOKING
    public Booking addBooking(Booking booking) {

        boolean exists = bookingRepository.existsByBookingDateAndBookingTime(
                booking.getBookingDate(),
                booking.getBookingTime()
        );

        if (exists) {
            throw new RuntimeException(
                    "This time slot is already booked!"
            );
        }

        return bookingRepository.save(booking);
    }

    // GET ALL BOOKINGS
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // GET BOOKING BY ID
    public Booking getBookingById(int id) {
        return bookingRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Booking not found!")
                );
    }

    // UPDATE BOOKING
    public Booking updateBooking(int id, Booking newBooking) {

        Booking existingBooking = getBookingById(id);

        boolean exists =
                bookingRepository.existsByBookingDateAndBookingTimeAndBookingIdNot(
                        newBooking.getBookingDate(),
                        newBooking.getBookingTime(),
                        id
                );

        if (exists) {
            throw new RuntimeException(
                    "This time slot is already booked!"
            );
        }

        existingBooking.setCustomerName(newBooking.getCustomerName());
        existingBooking.setServiceName(newBooking.getServiceName());
        existingBooking.setBookingDate(newBooking.getBookingDate());
        existingBooking.setBookingTime(newBooking.getBookingTime());
        existingBooking.setBookingStatus(newBooking.getBookingStatus());

        return bookingRepository.save(existingBooking);
    }

    // DELETE BOOKING
    public void deleteBooking(int id) {
        bookingRepository.deleteById(id);
    }
}
