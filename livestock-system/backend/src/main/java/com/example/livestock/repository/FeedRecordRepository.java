package com.example.livestock.repository;

import com.example.livestock.model.FeedRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface FeedRecordRepository extends JpaRepository<FeedRecord, Long> {
    List<FeedRecord> findByAnimalId(Long animalId);

    @Query("SELECT SUM(f.quantityKg * f.costPerKg) FROM FeedRecord f")
    Double totalFeedCost();

    @Query("SELECT f.feedType, SUM(f.quantityKg) FROM FeedRecord f GROUP BY f.feedType")
    List<Object[]> feedConsumptionByType();
}
