package com.incomeshield.service;

import com.incomeshield.model.User;
import com.incomeshield.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public Optional<User> findByPhone(String phone) {
        return userRepository.findByPhone(phone);
    }

    public boolean existsByPhone(String phone) {
        return userRepository.existsByPhone(phone);
    }

    public User findById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found: " + id));
    }

    @Transactional
    public User createUser(String phone) {
        User user = new User();
        user.setPhone(phone);
        return userRepository.save(user);
    }

    @Transactional
    public User updateProfile(Long userId, String name, String city,
                               String vehicleType, Integer dailyHours) {
        User user = findById(userId);
        if (name != null) user.setName(name);
        if (city != null) user.setCity(city);
        if (vehicleType != null) user.setVehicleType(vehicleType);
        if (dailyHours != null) user.setDailyHours(dailyHours);
        return userRepository.save(user);
    }
}
