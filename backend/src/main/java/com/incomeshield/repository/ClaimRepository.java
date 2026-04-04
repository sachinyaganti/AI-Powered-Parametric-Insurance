package com.incomeshield.repository;

import com.incomeshield.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface ClaimRepository extends JpaRepository<Claim, Long> {
    List<Claim> findByUserIdOrderByCreatedAtDesc(Long userId);
    long countByUserIdAndCreatedAtAfter(Long userId, LocalDateTime since);
    boolean existsByUserIdAndTriggerTypeAndCreatedAtAfter(Long userId, String triggerType, LocalDateTime since);
}
