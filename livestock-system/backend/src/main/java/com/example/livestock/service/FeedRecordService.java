package com.example.livestock.service;

import com.example.livestock.model.Animal;
import com.example.livestock.model.FeedRecord;
import com.example.livestock.repository.AnimalRepository;
import com.example.livestock.repository.FeedRecordRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class FeedRecordService {
    private final FeedRecordRepository repo;
    private final AnimalRepository animalRepo;

    public FeedRecordService(FeedRecordRepository repo, AnimalRepository animalRepo) {
        this.repo = repo;
        this.animalRepo = animalRepo;
    }

    public List<FeedRecord> getAll() { return repo.findAll(); }

    public List<FeedRecord> getByAnimal(Long animalId) { return repo.findByAnimalId(animalId); }

    public FeedRecord save(Long animalId, FeedRecord record) {
        Animal animal = animalRepo.findById(animalId)
            .orElseThrow(() -> new RuntimeException("Animal not found: " + animalId));
        record.setAnimal(animal);
        return repo.save(record);
    }

    public void delete(Long id) { repo.deleteById(id); }

    public Map<String, Object> getFeedStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalCost", repo.totalFeedCost());
        Map<String, Double> byType = new LinkedHashMap<>();
        for (Object[] row : repo.feedConsumptionByType()) {
            byType.put((String) row[0], (Double) row[1]);
        }
        stats.put("byType", byType);
        return stats;
    }
}
