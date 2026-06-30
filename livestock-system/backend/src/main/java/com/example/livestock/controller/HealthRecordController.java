package com.example.livestock.controller;

import com.example.livestock.model.HealthRecord;
import com.example.livestock.service.HealthRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin("*")
@RestController
@RequestMapping("/api")
public class HealthRecordController {

    private final HealthRecordService service;

    public HealthRecordController(HealthRecordService service) { this.service = service; }

    @GetMapping("/health-records")
    public List<HealthRecord> getAll() { return service.getAll(); }

    @GetMapping("/animals/{animalId}/health-records")
    public List<HealthRecord> getByAnimal(@PathVariable Long animalId) {
        return service.getByAnimal(animalId);
    }

    @GetMapping("/health-records/upcoming")
    public List<HealthRecord> getUpcoming(@RequestParam(defaultValue = "30") int days) {
        return service.getUpcomingDue(days);
    }

    @GetMapping("/health-records/overdue")
    public List<HealthRecord> getOverdue() { return service.getOverdue(); }

    @PostMapping("/animals/{animalId}/health-records")
    public HealthRecord create(@PathVariable Long animalId, @RequestBody HealthRecord record) {
        return service.save(animalId, record);
    }

    @DeleteMapping("/health-records/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
