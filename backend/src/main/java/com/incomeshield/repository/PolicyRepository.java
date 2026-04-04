package com.incomeshield.repository;

import com.incomeshield.model.Policy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PolicyRepository extends JpaRepository<Policy, Long> {
    Optional<Policy> findTopByUserIdAndActiveOrderByIdDesc(Long userId, boolean active);
    Optional<Policy> findTopByUserIdOrderByIdDesc(Long userId);
}
