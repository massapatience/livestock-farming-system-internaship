package com.example.livestock.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "feed_records")
public class FeedRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "animal_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Animal animal;

    private String feedType;         // HAY, GRAIN, PELLETS, GRASS, SUPPLEMENT
    private Double quantityKg;
    private String feedingTime;      // MORNING, AFTERNOON, EVENING
    private LocalDate date;
    private Double costPerKg;
    private String notes;
}
