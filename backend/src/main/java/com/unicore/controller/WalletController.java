package com.unicore.controller;

import com.unicore.model.MycampusWallet;
import com.unicore.service.WalletService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/wallets")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService service;

    @GetMapping
    public List<MycampusWallet> getAll() { return service.findAll(); }

    @GetMapping("/{id}")
    public MycampusWallet getById(@PathVariable Long id) { return service.findById(id); }

    @PostMapping
    public MycampusWallet create(@RequestBody MycampusWallet w) { return service.save(w); }

    @PatchMapping("/{id}/topup")
    public MycampusWallet topUp(@PathVariable Long id, @RequestParam BigDecimal amount) {
        return service.topUp(id, amount);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
