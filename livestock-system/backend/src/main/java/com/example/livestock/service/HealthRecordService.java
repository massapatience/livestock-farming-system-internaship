package com.example.livestock.service;

import com.example.livestock.model.Animal;
import com.example.livestock.model.HealthRecord;
import com.example.livestock.repository.AnimalRepository;
import com.example.livestock.repository.HealthRecordRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class HealthRecordService {
    private final HealthRecordRepository repo;
    private final AnimalRepository animalRepo;

    public HealthRecordService(HealthRecordRepository repo, AnimalRepository animalRepo) {
        this.repo = repo;
        this.animalRepo = animalRepo;
    }

    public List<HealthRecord> getAll() { return repo.findAll(); }

    public List<HealthRecord> getByAnimal(Long animalId) { return repo.findByAnimalId(animalId); }

    public HealthRecord save(Long animalId, HealthRecord record) {
        Animal animal = animalRepo.findById(animalId)
            .orElseThrow(() -> new RuntimeException("Animal not found: " + animalId));
        record.setAnimal(animal);
        return repo.save(record);
    }

    public void delete(Long id) { repo.deleteById(id); }

    public List<HealthRecord> getUpcomingDue(int daysAhead) {
        LocalDate today = LocalDate.now();
        LocalDate upcoming = today.plusDays(daysAhead);
        return repo.findUpcomingDue(today, upcoming);
    }

    public List<HealthRecord> getOverdue() {
        return repo.findByNextDueDateBefore(LocalDate.now());
    }
}
