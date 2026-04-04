package com.incomeshield.controller;

import com.incomeshield.service.RiskEngineService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/risk")
public class RiskController {

    @Autowired
    private RiskEngineService riskEngine;

    /**
     * POST /api/risk/score
     * Body: { "rainfall": 55.0, "temperature": 38.0, "aqi": 260 }
     * Returns: risk score, premium, level, and trigger flags.
     */
    @PostMapping("/score")
    public ResponseEntity<?> getRiskScore(@RequestBody Map<String, Object> body) {
        double rainfall = Double.parseDouble(String.valueOf(body.getOrDefault("rainfall", 0)));
        double temperature = Double.parseDouble(String.valueOf(body.getOrDefault("temperature", 30)));
        int aqi = Integer.parseInt(String.valueOf(body.getOrDefault("aqi", 100)));

        double score = riskEngine.calculateRiskScore(rainfall, temperature, aqi);
        double premium = riskEngine.calculatePremium(score);
        String level = riskEngine.getRiskLevel(score);

        boolean rainTriggered = rainfall > riskEngine.getRainThreshold();
        boolean tempTriggered = temperature > riskEngine.getTempThreshold();
        boolean aqiTriggered = aqi > riskEngine.getAqiThreshold();

        return ResponseEntity.ok(Map.of(
                "riskScore", score,
                "riskLevel", level,
                "weeklyPremium", premium,
                "triggers", Map.of(
                        "rain", rainTriggered,
                        "heatwave", tempTriggered,
                        "pollution", aqiTriggered
                ),
                "inputs", Map.of("rainfall", rainfall, "temperature", temperature, "aqi", aqi)
        ));
    }

    /** GET /api/risk/thresholds — returns trigger thresholds. */
    @GetMapping("/thresholds")
    public ResponseEntity<?> getThresholds() {
        return ResponseEntity.ok(Map.of(
                "rainMm", riskEngine.getRainThreshold(),
                "temperatureCelsius", riskEngine.getTempThreshold(),
                "aqi", riskEngine.getAqiThreshold()
        ));
    }
}
