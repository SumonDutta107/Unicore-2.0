package com.unicore.controller;

import com.unicore.model.AcademicCalendar;
import com.unicore.service.AcademicCalendarService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/academic-calendar")
@RequiredArgsConstructor
public class AcademicCalendarController {

    private final AcademicCalendarService service;

    @GetMapping
    public List<AcademicCalendar> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public AcademicCalendar getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public AcademicCalendar create(@RequestBody AcademicCalendar e) { return service.save(e); }

    @PutMapping("/{id}")
    public AcademicCalendar update(@PathVariable Long id, @RequestBody AcademicCalendar e) {
        return service.update(id, e);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
