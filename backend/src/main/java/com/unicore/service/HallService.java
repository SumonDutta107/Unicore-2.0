package com.unicore.service;

import com.unicore.model.Hall;
import com.unicore.repository.HallRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HallService {

    private final HallRepository repo;

    public List<Hall> findAll() { return repo.findAll(); }

    public Hall findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Hall not found: " + id));
    }

    public Hall save(Hall h) { return repo.save(h); }

    public Hall update(Long id, Hall h) {
        findById(id);
        h.setHallId(id);
        return repo.save(h);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
