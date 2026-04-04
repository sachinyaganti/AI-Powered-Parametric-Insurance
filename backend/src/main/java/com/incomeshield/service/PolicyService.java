package com.incomeshield.service;

import com.incomeshield.model.Policy;
import com.incomeshield.model.User;
import com.incomeshield.repository.PolicyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.Optional;

@Service
public class PolicyService {

    @Autowired
    private PolicyRepository policyRepository;

    public Optional<Policy> getActivePolicy(Long userId) {
        return policyRepository.findTopByUserIdAndActiveOrderByIdDesc(userId, true);
    }

    public Optional<Policy> getLatestPolicy(Long userId) {
        return policyRepository.findTopByUserIdOrderByIdDesc(userId);
    }

    @Transactional
    public Policy createOrUpdatePolicy(User user, double riskScore) {
        // Deactivate existing policies
        policyRepository.findTopByUserIdAndActiveOrderByIdDesc(user.getId(), true)
                .ifPresent(p -> { p.setActive(false); policyRepository.save(p); });

        double premium = computePremium(riskScore);
        Policy policy = new Policy(user, premium, riskScore, LocalDate.now().plusYears(1));
        return policyRepository.save(policy);
    }

    public double computePremium(double riskScore) {
        // Simple formula: base ₹50 + 1% of risk score scaled to ₹200
        return 50 + (riskScore / 100.0) * 200;
    }
}
