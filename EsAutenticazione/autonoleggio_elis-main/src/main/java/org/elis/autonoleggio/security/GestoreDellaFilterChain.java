package org.elis.autonoleggio.security;

import org.elis.autonoleggio.entities.Ruolo;
import lombok.RequiredArgsConstructor;
import org.elis.autonoleggio.utilities.PathUtil;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.annotation.web.configurers.HeadersConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class GestoreDellaFilterChain {

    private final AccessDeniedHandler accessDeniedHandler;
    private final SecurityResponseHandler responseHandler;
    private final FilterJwt filterJwt;
    private final CustomFilter customFilter;
    private final AuthenticationProvider provider;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity) throws Exception {
        String[] optionsPath = {PathUtil.ALL_SECURE,PathUtil.UTENTE_SECURE,PathUtil.ADMIN_SECURE,PathUtil.LOGGED_SECURE};
        httpSecurity.csrf(AbstractHttpConfigurer::disable)
                .headers(cust -> cust.frameOptions(HeadersConfigurer.FrameOptionsConfig::disable))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(HttpMethod.OPTIONS, optionsPath).permitAll()
                        .requestMatchers(PathUtil.ALL_SECURE).permitAll()
                        .requestMatchers(PathUtil.UTENTE_SECURE).hasRole(Ruolo.UTENTE.name())
                        .requestMatchers(PathUtil.ADMIN_SECURE).hasRole(Ruolo.ADMIN.name())
                        .anyRequest().permitAll()
                )
                .exceptionHandling(h -> h
                        .authenticationEntryPoint(responseHandler)
                        .accessDeniedHandler(accessDeniedHandler))
                .sessionManagement(sess -> sess.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .cors(AbstractHttpConfigurer::disable)
                .authenticationProvider(provider)
                .addFilterBefore(filterJwt, UsernamePasswordAuthenticationFilter.class)
                .addFilterAfter(customFilter, FilterJwt.class);
        return httpSecurity.build();
    }
}
