
package com.learnify.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.learnify.dto.AuthDtos.*;
import com.learnify.dto.AuthDtos.AuthResponse;
import com.learnify.dto.AuthDtos.LoginRequest;
import com.learnify.dto.AuthDtos.RegisterRequest;
import com.learnify.entity.AppUser;
import com.learnify.entity.Role;
import com.learnify.exception.ApiException;
import com.learnify.repository.UserRepository;
import com.learnify.security.JwtService;

@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(
            UserRepository users,
            PasswordEncoder encoder,
            JwtService jwt
    ) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    @Transactional
    public AuthResponse register(RegisterRequest r) {

        if (users.existsByEmailIgnoreCase(r.email())) {
            throw new ApiException(
                HttpStatus.CONFLICT,
                "Email is already registered."
            );
        }

        AppUser u = new AppUser();

        u.setFullName(r.fullName().trim());
        u.setEmail(r.email().trim().toLowerCase());
        u.setPassword(encoder.encode(r.password()));
        u.setPhone(r.phone());
        u.setRole(Role.STUDENT);

        users.save(u);

        return response(u);
    }

    public AuthResponse login(LoginRequest r) {

        AppUser u = users.findByEmailIgnoreCase(r.email())
            .orElseThrow(() -> new ApiException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password."
            ));

        if (!encoder.matches(r.password(), u.getPassword())) {
            throw new ApiException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password."
            );
        }

        Role selectedRole = Role.valueOf(
            r.role().trim().toUpperCase()
        );

        if (u.getRole() != selectedRole) {
            throw new ApiException(
                HttpStatus.FORBIDDEN,
                "This account does not belong to the selected login role."
            );
        }

        return response(u);
    }

    private AuthResponse response(AppUser u) {

        return new AuthResponse(
            jwt.generate(u),
            "Bearer",
            u.getId(),
            u.getFullName(),
            u.getEmail(),
            u.getRole().name()
        );
    }
}
