package com.unicore.controller;

import com.unicore.model.WashingSlot;
import com.unicore.service.WashingSlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/washing-slots")
@RequiredArgsConstructor
public class WashingSlotController {

    private final WashingSlotService service;

    @GetMapping
    public List<WashingSlot> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public WashingSlot getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public WashingSlot create(@RequestBody WashingSlot s) { return service.save(s); }

    @PatchMapping("/{id}/book")
    public WashingSlot book(@PathVariable Long id) { return service.book(id); }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
