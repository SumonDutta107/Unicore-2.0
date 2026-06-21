package com.unicore.service;

import com.unicore.model.AcademicCalendar;
import com.unicore.repository.AcademicCalendarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AcademicCalendarService {

    private final AcademicCalendarRepository repo;

    public List<AcademicCalendar> findAll() { return repo.findAll(); }

    public AcademicCalendar findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("AcademicCalendar not found: " + id));
    }

    public AcademicCalendar save(AcademicCalendar e) { return repo.save(e); }

    public AcademicCalendar update(Long id, AcademicCalendar e) {
        findById(id);
        e.setAcademicCalendarId(id);
        return repo.save(e);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
