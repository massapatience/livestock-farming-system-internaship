package com.example.livestock.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "production_records")
public class ProductionRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "animal_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Animal animal;

    private String productType;     // MILK, EGGS, WOOL, MEAT_WEIGHT
    private Double quantity;
    private String unit;            // LITERS, UNITS, KG
    private LocalDate date;
    private Double pricePerUnit;
    private String quality;         // GRADE_A, GRADE_B, GRADE_C
    private String notes;
}
