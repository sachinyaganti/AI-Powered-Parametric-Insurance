package com.incomeshield.controller;

import com.incomeshield.model.User;
import com.incomeshield.security.JwtUtil;
import com.incomeshield.service.OtpService;
import com.incomeshield.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired private OtpService otpService;
    @Autowired private UserService userService;
    @Autowired private JwtUtil jwtUtil;

    /**
     * POST /api/auth/send-otp
     * Body: { "phone": "9876543210" }
     */
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> body) {
        String phone = body.getOrDefault("phone", "").trim();
        if (phone.length() < 10)
            return ResponseEntity.badRequest().body(Map.of("error", "Valid 10-digit phone required"));
        otpService.generateAndSend(phone);
        boolean isExisting = userService.existsByPhone(phone);
        return ResponseEntity.ok(Map.of(
            "message", "OTP sent to " + phone,
            "isExistingUser", isExisting
        ));
    }

    /**
     * POST /api/auth/verify-otp
     * Body: { "phone": "9876543210", "otp": "123456" }
     */
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
        String phone = body.getOrDefault("phone", "").trim();
        String otp   = body.getOrDefault("otp", "").trim();

        if (!otpService.verify(phone, otp))
            return ResponseEntity.status(401).body(Map.of("error", "Invalid or expired OTP"));

        // Existing user → issue JWT immediately
        Optional<User> existing = userService.findByPhone(phone);
        if (existing.isPresent()) {
            User u = existing.get();
            String token = jwtUtil.generateToken(u.getId());
            return ResponseEntity.ok(Map.of(
                "token", token,
                "isNewUser", false,
                "user", toUserMap(u)
            ));
        }

        // New user → partial token or flag to complete profile
        User newUser = userService.createUser(phone);
        String token = jwtUtil.generateToken(newUser.getId());
        return ResponseEntity.ok(Map.of(
            "token", token,
            "isNewUser", true,
            "user", toUserMap(newUser)
        ));
    }

    /**
     * POST /api/auth/register
     * Header: Authorization: Bearer <token>
     * Body: { "name": "Ravi", "city": "Hyderabad", "vehicleType": "Scooter", "dailyHours": 8 }
     */
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, Object> body,
                                      @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "").trim();
        if (!jwtUtil.isValid(token))
            return ResponseEntity.status(401).body(Map.of("error", "Invalid token"));

        Long userId = jwtUtil.extractUserId(token);
        String name = (String) body.getOrDefault("name", "");
        String city = (String) body.getOrDefault("city", "Hyderabad");
        String vehicle = (String) body.getOrDefault("vehicleType", "Bicycle");
        int hours = Integer.parseInt(String.valueOf(body.getOrDefault("dailyHours", 8)));

        User updated = userService.updateProfile(userId, name, city, vehicle, hours);
        return ResponseEntity.ok(Map.of("user", toUserMap(updated), "token", token));
    }

    private Map<String, Object> toUserMap(User u) {
        return Map.of(
            "id", u.getId(),
            "phone", u.getPhone() != null ? u.getPhone() : "",
            "name", u.getName() != null ? u.getName() : "",
            "city", u.getCity() != null ? u.getCity() : "",
            "vehicleType", u.getVehicleType() != null ? u.getVehicleType() : "",
            "dailyHours", u.getDailyHours() != null ? u.getDailyHours() : 8
        );
    }
}
