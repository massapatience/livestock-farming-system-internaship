package com.example.livestock.repository;

import com.example.livestock.model.Animal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface AnimalRepository extends JpaRepository<Animal, Long> {
    List<Animal> findBySpecies(String species);
    List<Animal> findByStatus(String status);
    long countBySpecies(String species);
    long countByStatus(String status);

    @Query("SELECT a.species, COUNT(a) FROM Animal a GROUP BY a.species")
    List<Object[]> countBySpeciesGrouped();
}
