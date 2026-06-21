package com.unicore.controller;

import com.unicore.model.VendingItem;
import com.unicore.model.VendingMachine;
import com.unicore.service.VendingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/vending")
@RequiredArgsConstructor
public class VendingController {

    private final VendingService service;

    @GetMapping("/machines")
    public List<VendingMachine> getAllMachines() { return service.findAllMachines(); }

    @GetMapping("/machines/{id}")
    public VendingMachine getMachine(@PathVariable Long id) { return service.findMachineById(id); }

    @PostMapping("/machines")
    public VendingMachine createMachine(@RequestBody VendingMachine m) { return service.saveMachine(m); }

    @DeleteMapping("/machines/{id}")
    public ResponseEntity<Void> deleteMachine(@PathVariable Long id) {
        service.deleteMachine(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/items")
    public List<VendingItem> getAllItems() { return service.findAllItems(); }

    @GetMapping("/items/{id}")
    public VendingItem getItem(@PathVariable Long id) { return service.findItemById(id); }

    @PostMapping("/items")
    public VendingItem createItem(@RequestBody VendingItem i) { return service.saveItem(i); }

    @DeleteMapping("/items/{id}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long id) {
        service.deleteItem(id);
        return ResponseEntity.noContent().build();
    }
}
