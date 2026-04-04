package com.incomeshield.controller;

import com.incomeshield.model.User;
import com.incomeshield.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserService userService;

    /** GET /api/users/me — returns current authenticated user */
    @GetMapping("/me")
    public ResponseEntity<?> getMe(@AuthenticationPrincipal User user) {
        if (user == null)
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        return ResponseEntity.ok(toUserMap(user));
    }

    /** PUT /api/users/profile — update name, city, vehicleType, dailyHours */
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@AuthenticationPrincipal User user,
                                            @RequestBody Map<String, Object> body) {
        if (user == null)
            return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));
        String name = (String) body.get("name");
        String city = (String) body.get("city");
        String vehicle = (String) body.get("vehicleType");
        Integer hours = body.get("dailyHours") != null
                ? Integer.parseInt(String.valueOf(body.get("dailyHours"))) : null;
        User updated = userService.updateProfile(user.getId(), name, city, vehicle, hours);
        return ResponseEntity.ok(toUserMap(updated));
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
