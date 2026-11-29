package com.learnify.security;

import java.nio.charset.StandardCharsets;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.learnify.entity.AppUser;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {
    private final SecretKey key;
    private final long expirationMs;
    public JwtService(@Value("${app.jwt.secret}") String secret, @Value("${app.jwt.expiration-ms:86400000}") long expirationMs) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8)); this.expirationMs=expirationMs;
    }
    public String generate(AppUser user) {
        Date now=new Date();
        return Jwts.builder().subject(user.getEmail()).claim("role",user.getRole().name()).issuedAt(now)
          .expiration(new Date(now.getTime()+expirationMs)).signWith(key).compact();
    }
    public String extractEmail(String token) { return claims(token).getSubject(); }
    public boolean isValid(String token, String email) { try { return email.equals(extractEmail(token)) && claims(token).getExpiration().after(new Date()); } catch(Exception ex){ return false; } }
    private Claims claims(String token) { return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload(); }
}
