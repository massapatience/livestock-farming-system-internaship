package com.example.livestock.controller;

import com.example.livestock.model.ProductionRecord;
import com.example.livestock.service.ProductionRecordService;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/api")
public class ProductionRecordController {

    private final ProductionRecordService service;

    public ProductionRecordController(ProductionRecordService service) { this.service = service; }

    @GetMapping("/production-records")
    public List<ProductionRecord> getAll() { return service.getAll(); }

    @GetMapping("/animals/{animalId}/production-records")
    public List<ProductionRecord> getByAnimal(@PathVariable Long animalId) {
        return service.getByAnimal(animalId);
    }

    @GetMapping("/production-records/stats")
    public Map<String, Object> getStats() { return service.getProductionStats(); }

    @PostMapping("/animals/{animalId}/production-records")
    public ProductionRecord create(@PathVariable Long animalId, @RequestBody ProductionRecord record) {
        return service.save(animalId, record);
    }

    @DeleteMapping("/production-records/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
