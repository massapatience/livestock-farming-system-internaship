package com.example.livestock.controller;

import com.example.livestock.model.Animal;
import com.example.livestock.service.AnimalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/animals")
public class AnimalController {

    private final AnimalService service;

    public AnimalController(AnimalService service) { this.service = service; }

    @GetMapping
    public List<Animal> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Animal> getById(@PathVariable Long id) {
        return service.getById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/species/{species}")
    public List<Animal> getBySpecies(@PathVariable String species) {
        return service.getBySpecies(species);
    }

    @GetMapping("/stats/dashboard")
    public Map<String, Object> getDashboardStats() {
        return service.getDashboardStats();
    }

    @PostMapping
    public Animal create(@RequestBody Animal animal) { return service.save(animal); }

    @PutMapping("/{id}")
    public Animal update(@PathVariable Long id, @RequestBody Animal animal) {
        return service.update(id, animal);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }
}
