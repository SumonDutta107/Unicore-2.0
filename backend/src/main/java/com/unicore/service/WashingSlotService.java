package com.unicore.service;

import com.unicore.model.WashingSlot;
import com.unicore.repository.WashingSlotRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WashingSlotService {

    private final WashingSlotRepository repo;

    public List<WashingSlot> findAll() { return repo.findAll(); }

    public WashingSlot findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("WashingSlot not found: " + id));
    }

    public WashingSlot save(WashingSlot s) { return repo.save(s); }

    public WashingSlot book(Long id) {
        WashingSlot s = findById(id);
        if (s.getStatus() == WashingSlot.SlotStatus.BOOKED)
            throw new RuntimeException("Slot already booked");
        s.setStatus(WashingSlot.SlotStatus.BOOKED);
        return repo.save(s);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
