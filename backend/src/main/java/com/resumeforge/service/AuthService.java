package com.resumeforge.service;

import com.resumeforge.dto.*;
import com.resumeforge.entity.User;
import com.resumeforge.exception.*;
import com.resumeforge.repository.UserRepository;
import com.resumeforge.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsServiceImpl userDetailsService;
    private final EmailService emailService;

    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ConflictException(
                    "Email already registered: " + request.getEmail()
            );
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new ConflictException(
                    "Username already taken: " + request.getUsername()
            );
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .role(User.Role.USER)
                .plan(User.Plan.FREE)
                .emailVerified(false)
                .isActive(true)
                .build();

        user = userRepository.save(user);

        log.info("New user registered: {}", user.getEmail());

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(user.getEmail());

        return buildAuthResponse(userDetails, user);
    }

    public AuthResponse login(LoginRequest request) {

        try {

            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getUsernameOrEmail(),
                            request.getPassword()
                    )
            );

        } catch (BadCredentialsException e) {

            throw new UnauthorizedException("Invalid credentials");

        } catch (DisabledException e) {

            throw new UnauthorizedException("Account is deactivated");
        }

        User user = userRepository.findByUsernameOrEmail(
                        request.getUsernameOrEmail(),
                        request.getUsernameOrEmail()
                )
                .orElseThrow(() ->
                        new UnauthorizedException("User not found"));

        user.setLastLogin(LocalDateTime.now());

        userRepository.save(user);

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(user.getEmail());

        return buildAuthResponse(userDetails, user);
    }

    public AuthResponse refreshToken(String refreshToken) {

        String username = jwtUtils.extractUsername(refreshToken);

        UserDetails userDetails =
                userDetailsService.loadUserByUsername(username);

        if (!jwtUtils.isTokenValid(refreshToken, userDetails)) {

            throw new UnauthorizedException(
                    "Invalid or expired refresh token"
            );
        }

        User user = userRepository.findByEmail(username)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User",
                                "email",
                                username
                        ));

        return buildAuthResponse(userDetails, user);
    }

    public void initiatePasswordReset(String email) {

        userRepository.findByEmail(email).ifPresent(user -> {

            String token = java.util.UUID.randomUUID().toString();

            user.setPasswordResetToken(token);

            user.setPasswordResetExpiry(
                    LocalDateTime.now().plusHours(2)
            );

            userRepository.save(user);

            emailService.sendPasswordResetEmail(
                    email,
                    user.getFirstName(),
                    token
            );

            log.info("Password reset initiated for: {}", email);
        });
    }

    public void resetPassword(
            String token,
            String newPassword
    ) {

        User user = userRepository.findByPasswordResetToken(token)
                .orElseThrow(() ->
                        new BadRequestException(
                                "Invalid or expired reset token"
                        ));

        if (user.getPasswordResetExpiry()
                .isBefore(LocalDateTime.now())) {

            throw new BadRequestException(
                    "Password reset token has expired"
            );
        }

        user.setPassword(
                passwordEncoder.encode(newPassword)
        );

        user.setPasswordResetToken(null);

        user.setPasswordResetExpiry(null);

        userRepository.save(user);

        log.info(
                "Password reset completed for: {}",
                user.getEmail()
        );
    }

    public void verifyEmail(String token) {

        throw new BadRequestException(
                "Email verification temporarily disabled"
        );
    }

    private AuthResponse buildAuthResponse(
            UserDetails userDetails,
            User user
    ) {

        String accessToken =
                jwtUtils.generateAccessToken(userDetails);

        String refreshToken =
                jwtUtils.generateRefreshToken(userDetails);

        UserProfileResponse profile =
                UserProfileResponse.builder()
                        .id(user.getId())
                        .username(user.getUsername())
                        .email(user.getEmail())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .profilePictureUrl(user.getProfilePictureUrl())
                        .role(user.getRole().name())
                        .plan(user.getPlan().name())
                        .emailVerified(user.getEmailVerified())
                        .createdAt(user.getCreatedAt())
                        .resumeCount(user.getResumes().size())
                        .build();

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtUtils.getExpirationMs() / 1000)
                .user(profile)
                .build();
    }
}