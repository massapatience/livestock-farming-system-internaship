package com.example.livestock.service;

import com.example.livestock.model.Animal;
import com.example.livestock.model.ProductionRecord;
import com.example.livestock.repository.AnimalRepository;
import com.example.livestock.repository.ProductionRecordRepository;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class ProductionRecordService {
    private final ProductionRecordRepository repo;
    private final AnimalRepository animalRepo;

    public ProductionRecordService(ProductionRecordRepository repo, AnimalRepository animalRepo) {
        this.repo = repo;
        this.animalRepo = animalRepo;
    }

    public List<ProductionRecord> getAll() { return repo.findAll(); }

    public List<ProductionRecord> getByAnimal(Long animalId) { return repo.findByAnimalId(animalId); }

    public ProductionRecord save(Long animalId, ProductionRecord record) {
        Animal animal = animalRepo.findById(animalId)
            .orElseThrow(() -> new RuntimeException("Animal not found: " + animalId));
        record.setAnimal(animal);
        return repo.save(record);
    }

    public void delete(Long id) { repo.deleteById(id); }

    public Map<String, Object> getProductionStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRevenue", repo.totalRevenue());
        Map<String, Double> byType = new LinkedHashMap<>();
        for (Object[] row : repo.productionByType()) {
            byType.put((String) row[0], (Double) row[1]);
        }
        stats.put("byType", byType);
        return stats;
    }
}
