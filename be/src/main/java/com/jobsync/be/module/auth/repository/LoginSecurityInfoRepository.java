package com.jobsync.be.module.auth.repository;

import com.jobsync.be.module.auth.entity.LoginSecurityInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LoginSecurityInfoRepository extends JpaRepository<LoginSecurityInfo, Long> {
    Optional<LoginSecurityInfo> findByUserId(Long userId);
}
