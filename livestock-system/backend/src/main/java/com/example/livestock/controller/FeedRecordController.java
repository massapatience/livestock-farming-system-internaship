package com.example.livestock.controller;

import com.example.livestock.model.FeedRecord;
import com.example.livestock.service.FeedRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/api")
public class FeedRecordController {

    private final FeedRecordService service;

    public FeedRecordController(FeedRecordService service) { this.service = service; }

    @GetMapping("/feed-records")
    public List<FeedRecord> getAll() { return service.getAll(); }

    @GetMapping("/animals/{animalId}/feed-records")
    public List<FeedRecord> getByAnimal(@PathVariable Long animalId) {
        return service.getByAnimal(animalId);
    }

    @GetMapping("/feed-records/stats")
    public Map<String, Object> getStats() { return service.getFeedStats(); }

    @PostMapping("/animals/{animalId}/feed-records")
    public FeedRecord create(@PathVariable Long animalId, @RequestBody FeedRecord record) {
        return service.save(animalId, record);
    }

    @DeleteMapping("/feed-records/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
