package com.unicore.repository;

import com.unicore.model.MycampusWallet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MycampusWalletRepository extends JpaRepository<MycampusWallet, Long> {}
