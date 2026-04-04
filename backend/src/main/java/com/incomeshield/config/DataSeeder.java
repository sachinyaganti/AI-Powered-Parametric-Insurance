package com.incomeshield.config;

import com.incomeshield.model.Claim;
import com.incomeshield.model.Policy;
import com.incomeshield.model.User;
import com.incomeshield.repository.ClaimRepository;
import com.incomeshield.repository.PolicyRepository;
import com.incomeshield.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedData(UserRepository userRepo, PolicyRepository policyRepo, ClaimRepository claimRepo) {
        return args -> {
            // Create demo user
            User ravi = new User("+919876543210", "Ravi Kumar", "Hyderabad", "Bicycle", 8);
            ravi = userRepo.save(ravi);

            // Create active policy
            Policy policy = new Policy(ravi, 82.0, 0.8, LocalDate.now().plusWeeks(1));
            policyRepo.save(policy);

            // Create past claims
            Claim c1 = new Claim(ravi, "Heavy Rain (58mm)", "RAIN", 58.0, 180.0);
            c1.setStatus("PAID");
            c1.setProcessedAt(LocalDateTime.now().minusDays(7));
            claimRepo.save(c1);

            Claim c2 = new Claim(ravi, "Heatwave (43°C)", "HEATWAVE", 43.0, 150.0);
            c2.setStatus("PAID");
            c2.setProcessedAt(LocalDateTime.now().minusDays(11));
            claimRepo.save(c2);

            Claim c3 = new Claim(ravi, "High Pollution (AQI 310)", "AQI", 310.0, 200.0);
            c3.setStatus("PAID");
            c3.setProcessedAt(LocalDateTime.now().minusDays(18));
            claimRepo.save(c3);

            System.out.println("✅ Income Shield: Demo data seeded successfully.");
        };
    }
}
