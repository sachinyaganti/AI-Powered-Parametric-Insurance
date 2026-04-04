package com.incomeshield.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "policies")
public class Policy {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private boolean active = true;
    private Double weeklyPremium;
    private Double riskScore;
    private Double coverageAmount = 500.0;
    private LocalDate expiryDate;

    public Policy() {}
    public Policy(User user, Double weeklyPremium, Double riskScore, LocalDate expiryDate) {
        this.user = user; this.weeklyPremium = weeklyPremium;
        this.riskScore = riskScore; this.expiryDate = expiryDate;
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public Double getWeeklyPremium() { return weeklyPremium; }
    public void setWeeklyPremium(Double weeklyPremium) { this.weeklyPremium = weeklyPremium; }
    public Double getRiskScore() { return riskScore; }
    public void setRiskScore(Double riskScore) { this.riskScore = riskScore; }
    public Double getCoverageAmount() { return coverageAmount; }
    public LocalDate getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDate expiryDate) { this.expiryDate = expiryDate; }
}
