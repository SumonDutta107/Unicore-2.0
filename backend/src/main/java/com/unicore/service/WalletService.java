package com.unicore.service;

import com.unicore.model.MycampusWallet;
import com.unicore.repository.MycampusWalletRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final MycampusWalletRepository repo;

    public List<MycampusWallet> findAll() { return repo.findAll(); }

    public MycampusWallet findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Wallet not found: " + id));
    }

    public MycampusWallet save(MycampusWallet w) { return repo.save(w); }

    public MycampusWallet topUp(Long id, BigDecimal amount) {
        MycampusWallet w = findById(id);
        w.setBalance(w.getBalance().add(amount));
        return repo.save(w);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
