package com.makemytrip.makemytrip.services;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.HashMap;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.makemytrip.makemytrip.models.Flight;
import com.makemytrip.makemytrip.models.Hotel;
import com.makemytrip.makemytrip.models.Users;
import com.makemytrip.makemytrip.models.Users.Booking;
import com.makemytrip.makemytrip.repositories.FlightRepository;
import com.makemytrip.makemytrip.repositories.HotelRepository;
import com.makemytrip.makemytrip.repositories.UserRepository;
import com.makemytrip.makemytrip.models.Cancellation;
import com.makemytrip.makemytrip.repositories.CancellationRepository;

@Service
public class BookingService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FlightRepository flightRepository;

    @Autowired
    private HotelRepository hotelRepository;

    @Autowired
    private CancellationRepository cancellationRepository;

    public Booking bookFlight(String userId, String flightId, int seats, double price) {
        Optional<Users> usersOptional = userRepository.findById(userId);
        Optional<Flight> flightOptional = flightRepository.findById(flightId);
        if (usersOptional.isPresent() && flightOptional.isPresent()) {
            Users user = usersOptional.get();
            Flight flight = flightOptional.get();
            if (flight.getAvailableSeats() >= seats) {
                flight.setAvailableSeats(flight.getAvailableSeats() - seats);
                flightRepository.save(flight);

                Booking booking = new Booking();
                booking.setType("Flight");
                booking.setBookingId(flightId);
                booking.setDate(LocalDate.now().toString());
                booking.setQuantity(seats);
                booking.setTotalPrice(price);
                booking.setBookingStatus("confirmed");
                booking.setReservationDateTime(LocalDateTime.now().toString());

                user.getBookings().add(booking);
                userRepository.save(user);
                return booking;
            } else {
                throw new RuntimeException("Not enough seats available");
            }
        }
        throw new RuntimeException("User or flight not found");
    }

    public Booking bookhotel(String userId, String hotelId, int rooms, double price) {
        Optional<Users> usersOptional = userRepository.findById(userId);
        Optional<Hotel> hotelOptional = hotelRepository.findById(hotelId);
        if (usersOptional.isPresent() && hotelOptional.isPresent()) {
            Users user = usersOptional.get();
            Hotel hotel = hotelOptional.get();
            if (hotel.getAvailableRooms() >= rooms) {
                hotel.setAvailableRooms(hotel.getAvailableRooms() - rooms);
                hotelRepository.save(hotel);

                Booking booking = new Booking();
                booking.setType("Hotel");
                booking.setBookingId(hotelId);
                booking.setDate(LocalDate.now().toString());
                booking.setQuantity(rooms);
                booking.setTotalPrice(price);
                booking.setBookingStatus("confirmed");
                booking.setReservationDateTime(LocalDateTime.now().toString());
                user.getBookings().add(booking);
                userRepository.save(user);
                return booking;
            } else {
                throw new RuntimeException("Not enough rooms available");
            }
        }
        throw new RuntimeException("User or hotel not found");
    }
 public ResponseEntity<?> getUserBookings(String userId) {
    Optional<Users> usersOptional = userRepository.findById(userId);
    if (usersOptional.isEmpty()) return ResponseEntity.badRequest().body("User not found");
    return ResponseEntity.ok(usersOptional.get().getBookings());
}  
    public ResponseEntity<?> cancelBooking(String userId, String bookingId, String reason) {
        java.util.List<String> allowedReasons = java.util.Arrays.asList(
                "Change of plans", "Found a better price", "Medical emergency", "Booked by mistake", "Other");
        if (reason == null || !allowedReasons.contains(reason)) {
            return ResponseEntity.badRequest().body("Invalid reason. Allowed reasons: " + allowedReasons);
        }

        Optional<Users> usersOptional = userRepository.findById(userId);
        if (usersOptional.isEmpty()) return ResponseEntity.badRequest().body("User not found");

        Users user = usersOptional.get();
        Users.Booking target = null;
        for (Users.Booking b : user.getBookings()) {
            if (b.getBookingId().equals(bookingId) && "confirmed".equals(b.getBookingStatus())) {
                target = b;
                break;
            }
        }
        if (target == null) return ResponseEntity.badRequest().body("Booking not found or already cancelled");

        LocalDateTime bookedAt;
        try {
            bookedAt = LocalDateTime.parse(target.getReservationDateTime());
        } catch (Exception e) {
            bookedAt = LocalDate.parse(target.getReservationDateTime().substring(0, 10)).atStartOfDay();
        }
        boolean within24hrs = LocalDateTime.now().isBefore(bookedAt.plusHours(24));
        double refund = within24hrs ? target.getTotalPrice() * 0.5 : 0.0;
        String refundStatus = refund > 0 ? "Pending" : "Completed";

        int qty = target.getQuantity();
        if ("Flight".equals(target.getType())) {
            Optional<Flight> fo = flightRepository.findById(bookingId);
            if (fo.isPresent()) {
                Flight f = fo.get();
                f.setAvailableSeats(f.getAvailableSeats() + qty);
                flightRepository.save(f);
            }
        } else if ("Hotel".equals(target.getType())) {
            Optional<Hotel> ho = hotelRepository.findById(bookingId);
            if (ho.isPresent()) {
                Hotel h = ho.get();
                h.setAvailableRooms(h.getAvailableRooms() + qty);
                hotelRepository.save(h);
            }
        }

        target.setBookingStatus("cancelled");
        target.setCancellationReason(reason);
        target.setRefundAmount(refund);
        target.setRefundStatus(refundStatus);
        userRepository.save(user);

        Cancellation c = new Cancellation();
        c.setBookingId(bookingId);
        c.setUserId(userId);
        c.setReason(reason);
        c.setOriginalAmount(target.getTotalPrice());
        c.setRefundAmount(refund);
        c.setRefundStatus(refundStatus);
        c.setCancelledAt(LocalDateTime.now());
        cancellationRepository.save(c);

        Map<String, Object> res = new HashMap<>();
        res.put("refundAmount", refund);
        res.put("refundStatus", refundStatus);
        res.put("refundMessage", within24hrs
                ? "Refund of Rs." + (int) refund + " in 5-7 business days"
                : "No refund applicable");
        return ResponseEntity.ok(res);
    }
}
