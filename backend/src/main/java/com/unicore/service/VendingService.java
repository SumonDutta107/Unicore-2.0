package com.unicore.service;

import com.unicore.model.VendingItem;
import com.unicore.model.VendingMachine;
import com.unicore.repository.VendingItemRepository;
import com.unicore.repository.VendingMachineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class VendingService {

    private final VendingMachineRepository machineRepo;
    private final VendingItemRepository itemRepo;

    public List<VendingMachine> findAllMachines() { return machineRepo.findAll(); }

    public VendingMachine findMachineById(Long id) {
        return machineRepo.findById(id).orElseThrow(() -> new RuntimeException("VendingMachine not found: " + id));
    }

    public VendingMachine saveMachine(VendingMachine m) { return machineRepo.save(m); }

    public void deleteMachine(Long id) { machineRepo.deleteById(id); }

    public List<VendingItem> findAllItems() { return itemRepo.findAll(); }

    public VendingItem findItemById(Long id) {
        return itemRepo.findById(id).orElseThrow(() -> new RuntimeException("VendingItem not found: " + id));
    }

    public VendingItem saveItem(VendingItem i) { return itemRepo.save(i); }

    public void deleteItem(Long id) { itemRepo.deleteById(id); }
}
