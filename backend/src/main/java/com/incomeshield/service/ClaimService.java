package com.incomeshield.service;

import com.incomeshield.model.Claim;
import com.incomeshield.model.User;
import com.incomeshield.repository.ClaimRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ClaimService {

    @Autowired
    private ClaimRepository claimRepository;

    @Value("${app.claim.payout-per-claim:500}")
    private double payoutAmount;

    /** Attempt to auto-generate a claim after a trigger fires. Returns null if fraud detected. */
    public Claim processTrigger(User user, String triggerType, String reason, double triggerValue) {
        // --- Fraud Detection ---
        // Rule 1: Max 3 claims per week
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusDays(7);
        long recentClaims = claimRepository.countByUserIdAndCreatedAtAfter(user.getId(), oneWeekAgo);
        if (recentClaims >= 3) return null; // Blocked

        // Rule 2: No duplicate trigger type within 24h
        LocalDateTime oneDayAgo = LocalDateTime.now().minusHours(24);
        boolean duplicate = claimRepository.existsByUserIdAndTriggerTypeAndCreatedAtAfter(
                user.getId(), triggerType, oneDayAgo);
        if (duplicate) return null; // Blocked

        // --- Create Claim ---
        Claim claim = new Claim(user, reason, triggerType, triggerValue, payoutAmount);
        claim = claimRepository.save(claim);

        // --- Auto-approve (mock Razorpay payout) ---
        claim.setStatus("PAID");
        claim.setProcessedAt(LocalDateTime.now());
        return claimRepository.save(claim);
    }

    public List<Claim> getClaimsForUser(Long userId) {
        return claimRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    public Map<String, Object> getFraudReport(Long userId) {
        LocalDateTime oneWeekAgo = LocalDateTime.now().minusDays(7);
        long recentCount = claimRepository.countByUserIdAndCreatedAtAfter(userId, oneWeekAgo);
        return Map.of(
                "userId", userId,
                "claimsLast7Days", recentCount,
                "maxAllowed", 3,
                "status", recentCount >= 3 ? "FLAGGED" : "CLEAN"
        );
    }
}
