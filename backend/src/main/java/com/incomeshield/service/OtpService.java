package com.incomeshield.service;

import com.incomeshield.model.OtpRecord;
import com.incomeshield.repository.OtpRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class OtpService {

    @Autowired
    private OtpRepository otpRepository;

    @Value("${app.otp.expiry-minutes:10}")
    private int expiryMinutes;

    @Value("${app.otp.on-console:true}")
    private boolean onConsole;

    private final Random random = new Random();

    /**
     * Generates a 6-digit OTP, persists it, and (in dev mode) prints to console.
     */
    @Transactional
    public String generateAndSend(String phone) {
        // Delete old OTPs for this phone
        otpRepository.deleteByPhone(phone);

        String otp = String.format("%06d", 100000 + random.nextInt(900000));
        LocalDateTime expiresAt = LocalDateTime.now().plusMinutes(expiryMinutes);
        OtpRecord record = new OtpRecord(phone, otp, expiresAt);
        otpRepository.save(record);

        if (onConsole) {
            System.out.println("==================================================");
            System.out.println("  📱 OTP for " + phone + " → " + otp);
            System.out.println("==================================================");
        }
        // TODO: Integrate Twilio SMS here for production
        return otp;
    }

    /**
     * Verifies the OTP. Returns true if valid and not expired.
     */
    @Transactional
    public boolean verify(String phone, String otp) {
        return otpRepository.findTopByPhoneOrderByCreatedAtDesc(phone)
                .map(record -> {
                    if (record.isVerified()) return false;
                    if (LocalDateTime.now().isAfter(record.getExpiresAt())) return false;
                    if (!record.getOtp().equals(otp)) return false;
                    record.setVerified(true);
                    otpRepository.save(record);
                    return true;
                })
                .orElse(false);
    }
}
