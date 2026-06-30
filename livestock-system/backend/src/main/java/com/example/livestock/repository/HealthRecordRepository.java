package com.example.livestock.repository;

import com.example.livestock.model.HealthRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.time.LocalDate;
import java.util.List;

public interface HealthRecordRepository extends JpaRepository<HealthRecord, Long> {
    List<HealthRecord> findByAnimalId(Long animalId);
    List<HealthRecord> findByNextDueDateBefore(LocalDate date);

    @Query("SELECT h FROM HealthRecord h WHERE h.nextDueDate BETWEEN :today AND :upcoming")
    List<HealthRecord> findUpcomingDue(LocalDate today, LocalDate upcoming);
}
