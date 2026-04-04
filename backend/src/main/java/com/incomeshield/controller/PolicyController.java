package com.incomeshield.controller;

import com.incomeshield.model.Policy;
import com.incomeshield.model.User;
import com.incomeshield.service.PolicyService;
import com.incomeshield.service.RiskEngineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/policies")
@CrossOrigin
public class PolicyController {

    @Autowired private PolicyService policyService;
    @Autowired private RiskEngineService riskEngineService;

    /** GET /api/policies/my — returns active policy for authenticated user */
    @GetMapping("/my")
    public ResponseEntity<?> getMyPolicy(@AuthenticationPrincipal User user) {
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        return policyService.getLatestPolicy(user.getId())
                .map(p -> ResponseEntity.ok(toPolicyMap(p)))
                .orElse(ResponseEntity.ok(Map.of("active", false, "message", "No policy found")));
    }

    /** POST /api/policies — create or refresh policy with latest risk score */
    @PostMapping
    public ResponseEntity<?> createPolicy(@AuthenticationPrincipal User user,
                                           @RequestBody(required = false) Map<String, Object> body) {
        if (user == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        double riskScore = riskEngineService.calculateRiskScore(10.0, 32.0, 150);
        Policy policy = policyService.createOrUpdatePolicy(user, riskScore);
        return ResponseEntity.ok(toPolicyMap(policy));
    }

    private Map<String, Object> toPolicyMap(Policy p) {
        return Map.of(
            "id", p.getId(),
            "active", p.isActive(),
            "weeklyPremium", p.getWeeklyPremium() != null ? p.getWeeklyPremium() : 50.0,
            "riskScore", p.getRiskScore() != null ? p.getRiskScore() : 0.0,
            "coverageAmount", p.getCoverageAmount() != null ? p.getCoverageAmount() : 500.0,
            "expiryDate", p.getExpiryDate() != null ? p.getExpiryDate().toString() : ""
        );
    }
}
