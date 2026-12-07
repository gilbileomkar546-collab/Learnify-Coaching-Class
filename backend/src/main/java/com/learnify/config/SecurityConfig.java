
package com.learnify.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.learnify.security.JwtAuthenticationFilter;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;

@OpenAPIDefinition(
    security = @SecurityRequirement(name = "bearerAuth")
)
@SecurityScheme(
    name = "bearerAuth",
    type = SecuritySchemeType.HTTP,
    scheme = "bearer",
    bearerFormat = "JWT"
)
@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            JwtAuthenticationFilter jwt
    ) throws Exception {

        return http
            .csrf(csrf -> csrf.disable())
            .cors(Customizer.withDefaults())
            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )
            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                    "/api/auth/**",
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/v3/api-docs/**",
                    "/error"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.POST, "/api/tasks"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.GET, "/api/tasks"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.GET, "/api/tasks/my"
                ).hasRole("STUDENT")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/tasks/assignments/*/status"
                ).hasRole("STUDENT")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/batches/faculty"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/courses",
                    "/api/batches"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/courses",
                    "/api/batches",
                    "/api/fees",
                    "/api/fees/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/courses/**",
                    "/api/batches/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/courses/**",
                    "/api/batches/**"
                ).hasRole("ADMIN")

                .requestMatchers("/api/faculty/**")
                .hasRole("ADMIN")

                .requestMatchers("/api/dashboard/**")
                .hasRole("ADMIN")

                .requestMatchers("/api/reports/**")
                .hasRole("ADMIN")

                .requestMatchers(
                    "/api/admissions/*/approve",
                    "/api/admissions/*/reject",
                    "/api/admissions/*/assign-batch"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/attendance/**"
                ).hasAnyRole("ADMIN", "FACULTY")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/students"
                ).hasAnyRole("ADMIN", "FACULTY")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/students/*"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/students/*"
                ).hasRole("ADMIN")

                .requestMatchers("/api/students/**")
                .hasAnyRole("ADMIN", "FACULTY", "STUDENT")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/attendance"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/attendance/**"
                ).hasAnyRole("ADMIN", "FACULTY", "STUDENT")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/fees"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/fees/**"
                ).hasAnyRole("ADMIN", "FACULTY", "STUDENT")

                .anyRequest().authenticated()
            )
            .addFilterBefore(
                jwt,
                UsernamePasswordAuthenticationFilter.class
            )
            .build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of(
            "http://localhost:5173",
            "http://127.0.0.1:5173",
            "https://gilbileomkar546-collab.github.io",
            "https://learnify-coaching-class.vercel.app"
        ));

        configuration.setAllowedMethods(List.of(
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ));

        configuration.setAllowedHeaders(List.of(
            "Authorization",
            "Content-Type",
            "Accept"
        ));

        configuration.setExposedHeaders(List.of(
            "Authorization"
        ));

        configuration.setAllowCredentials(false);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
