package com.example.livestock.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "health_records")
public class HealthRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "animal_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Animal animal;

    private String recordType;      // VACCINATION, TREATMENT, CHECKUP, DEWORMING
    private String description;
    private String medication;
    private Double dosage;
    private String veterinarian;
    private LocalDate date;
    private LocalDate nextDueDate;
    private String outcome;         // HEALTHY, RECOVERING, CRITICAL
    private String notes;
}
