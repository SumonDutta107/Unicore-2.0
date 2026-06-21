package com.unicore.service;

import com.unicore.model.HallDues;
import com.unicore.repository.HallDuesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HallDuesService {

    private final HallDuesRepository repo;

    public List<HallDues> findAll() { return repo.findAll(); }

    public HallDues findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("HallDues not found: " + id));
    }

    public HallDues save(HallDues d) { return repo.save(d); }

    public HallDues update(Long id, HallDues d) {
        findById(id);
        d.setDueId(id);
        return repo.save(d);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
