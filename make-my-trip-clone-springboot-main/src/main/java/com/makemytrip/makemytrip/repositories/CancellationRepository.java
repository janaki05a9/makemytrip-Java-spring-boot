package com.makemytrip.makemytrip.repositories;

import com.makemytrip.makemytrip.models.Cancellation;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface CancellationRepository extends MongoRepository<Cancellation, String> {
    boolean existsByBookingId(String bookingId);
    Optional<Cancellation> findByBookingId(String bookingId);
    List<Cancellation> findByUserId(String userId);
}
