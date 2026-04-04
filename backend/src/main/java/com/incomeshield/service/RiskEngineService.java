package com.incomeshield.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Mock AI Risk Engine.
 * Simulates a trained ML model that predicts disruption probability (0.0 – 1.0)
 * based on environmental inputs: rainfall, temperature, and AQI.
 */
@Service
public class RiskEngineService {

    @Value("${app.risk.factor:40}")
    private double riskFactor;

    @Value("${app.risk.base-premium:50}")
    private double basePremium;

    @Value("${app.risk.trigger.rain-mm:50}")
    private double rainThreshold;

    @Value("${app.risk.trigger.temp-celsius:42}")
    private double tempThreshold;

    @Value("${app.risk.trigger.aqi:300}")
    private double aqiThreshold;

    /** Calculate a composite risk score in range [0.0, 1.0]. */
    public double calculateRiskScore(double rainfallMm, double temperatureCelsius, int aqi) {
        double score = 0.0;

        // Rain contribution: up to 45%
        if (rainfallMm > 0) {
            score += Math.min((rainfallMm / 100.0) * 0.45, 0.45);
        }

        // Temperature contribution: up to 30%
        if (temperatureCelsius > 30) {
            score += Math.min(((temperatureCelsius - 30) / 20.0) * 0.30, 0.30);
        }

        // AQI contribution: up to 25%
        if (aqi > 100) {
            score += Math.min(((aqi - 100) / 400.0) * 0.25, 0.25);
        }

        return Math.min(Math.round(score * 100.0) / 100.0, 1.0);
    }

    /** Calculate weekly premium from risk score. */
    public double calculatePremium(double riskScore) {
        return Math.round(basePremium + riskScore * riskFactor);
    }

    /** Returns the risk level label. */
    public String getRiskLevel(double score) {
        if (score < 0.35) return "LOW";
        if (score < 0.65) return "MODERATE";
        return "HIGH";
    }

    public double getRainThreshold() { return rainThreshold; }
    public double getTempThreshold() { return tempThreshold; }
    public double getAqiThreshold() { return aqiThreshold; }
}
