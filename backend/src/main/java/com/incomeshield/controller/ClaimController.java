package com.incomeshield.controller;

import com.incomeshield.model.Claim;
import com.incomeshield.model.User;
import com.incomeshield.service.ClaimService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/claims")
@CrossOrigin
public class ClaimController {

    @Autowired private ClaimService claimService;

    /** GET /api/claims/my — returns all claims for the authenticated user */
    @GetMapping("/my")
    public ResponseEntity<?> getMyClaims(@AuthenticationPrincipal User user) {
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        List<Map<String, Object>> claims = claimService.getClaimsForUser(user.getId())
                .stream().map(this::toClaimMap).collect(Collectors.toList());
        return ResponseEntity.ok(claims);
    }

    /**
     * POST /api/claims/trigger
     * Body: { "triggerType": "RAIN", "reason": "Heavy Rain (78mm)", "triggerValue": 78.0 }
     */
    @PostMapping("/trigger")
    public ResponseEntity<?> triggerClaim(@AuthenticationPrincipal User user,
                                           @RequestBody Map<String, Object> body) {
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        String triggerType  = (String) body.getOrDefault("triggerType", "MANUAL");
        String reason       = (String) body.getOrDefault("reason", "Manual trigger");
        double triggerValue = Double.parseDouble(String.valueOf(body.getOrDefault("triggerValue", 0.0)));

        Claim claim = claimService.processTrigger(user, triggerType, reason, triggerValue);
        if (claim == null)
            return ResponseEntity.status(429).body(Map.of(
                "error", "Claim blocked by fraud prevention (max 3 claims/week or duplicate trigger)"));
        return ResponseEntity.ok(toClaimMap(claim));
    }

    /** GET /api/claims/fraud-report — fraud status for current user */
    @GetMapping("/fraud-report")
    public ResponseEntity<?> fraudReport(@AuthenticationPrincipal User user) {
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        return ResponseEntity.ok(claimService.getFraudReport(user.getId()));
    }

    private Map<String, Object> toClaimMap(Claim c) {
        return Map.of(
            "id", c.getId(),
            "claimCode", c.getClaimCode() != null ? c.getClaimCode() : "",
            "reason", c.getReason() != null ? c.getReason() : "",
            "triggerType", c.getTriggerType() != null ? c.getTriggerType() : "",
            "amount", c.getPayoutAmount() != null ? c.getPayoutAmount() : 0.0,
            "status", c.getStatus() != null ? c.getStatus() : "PENDING",
            "createdAt", c.getCreatedAt() != null ? c.getCreatedAt().toString() : ""
        );
    }
}
