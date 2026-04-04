package com.incomeshield.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "claims")
public class Claim {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String claimCode;
    private String reason;
    private String triggerType;   // RAIN, HEATWAVE, AQI, CURFEW
    private Double triggerValue;
    private Double payoutAmount;
    private String status;        // PENDING, APPROVED, PAID, REJECTED

    @Column(updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime processedAt;

    // Fraud detection flags
    private boolean gpsVerified = true;
    private boolean duplicateFlag = false;

    public Claim() {}
    public Claim(User user, String reason, String triggerType, Double triggerValue, Double payoutAmount) {
        this.user = user; this.reason = reason; this.triggerType = triggerType;
        this.triggerValue = triggerValue; this.payoutAmount = payoutAmount;
        this.status = "PENDING";
        this.claimCode = "CLM-" + System.currentTimeMillis();
    }

    // Getters & Setters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getClaimCode() { return claimCode; }
    public String getReason() { return reason; }
    public String getTriggerType() { return triggerType; }
    public Double getTriggerValue() { return triggerValue; }
    public Double getPayoutAmount() { return payoutAmount; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getProcessedAt() { return processedAt; }
    public void setProcessedAt(LocalDateTime processedAt) { this.processedAt = processedAt; }
    public boolean isGpsVerified() { return gpsVerified; }
    public boolean isDuplicateFlag() { return duplicateFlag; }
    public void setDuplicateFlag(boolean duplicateFlag) { this.duplicateFlag = duplicateFlag; }
}
