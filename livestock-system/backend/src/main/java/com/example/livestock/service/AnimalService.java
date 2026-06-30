package com.example.livestock.service;

import com.example.livestock.model.Animal;
import com.example.livestock.repository.AnimalRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class AnimalService {
    private final AnimalRepository repo;

    public AnimalService(AnimalRepository repo) { this.repo = repo; }

    public List<Animal> getAll() { return repo.findAll(); }

    public Optional<Animal> getById(Long id) { return repo.findById(id); }

    public Animal save(Animal animal) { return repo.save(animal); }

    public Animal update(Long id, Animal updated) {
        updated.setId(id);
        return repo.save(updated);
    }

    public void delete(Long id) { repo.deleteById(id); }

    public List<Animal> getBySpecies(String species) { return repo.findBySpecies(species); }

    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalAnimals", repo.count());
        stats.put("activeAnimals", repo.countByStatus("ACTIVE"));
        stats.put("quarantineAnimals", repo.countByStatus("QUARANTINE"));

        Map<String, Long> bySpecies = new LinkedHashMap<>();
        for (Object[] row : repo.countBySpeciesGrouped()) {
            bySpecies.put((String) row[0], (Long) row[1]);
        }
        stats.put("bySpecies", bySpecies);
        return stats;
    }
}
