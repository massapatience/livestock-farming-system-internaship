package com.example.livestock.repository;

import com.example.livestock.model.ProductionRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ProductionRecordRepository extends JpaRepository<ProductionRecord, Long> {
    List<ProductionRecord> findByAnimalId(Long animalId);

    @Query("SELECT p.productType, SUM(p.quantity) FROM ProductionRecord p GROUP BY p.productType")
    List<Object[]> productionByType();

    @Query("SELECT SUM(p.quantity * p.pricePerUnit) FROM ProductionRecord p")
    Double totalRevenue();
}
