package com.example.livestock.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "animals")
public class Animal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String tagNumber;       // e.g. "COW-001"
    private String name;
    private String species;         // CATTLE, POULTRY, PIG, GOAT_SHEEP
    private String breed;
    private String gender;          // MALE, FEMALE
    private LocalDate dateOfBirth;
    private Double weightKg;
    private String status;          // ACTIVE, SOLD, DECEASED, QUARANTINE
    private String notes;
    private LocalDate acquiredDate;
    private String acquiredFrom;
}
