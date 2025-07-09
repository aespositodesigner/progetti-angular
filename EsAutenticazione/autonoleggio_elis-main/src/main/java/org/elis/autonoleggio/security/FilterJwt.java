package org.elis.autonoleggio.security;

import io.jsonwebtoken.ExpiredJwtException;
import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.entities.Utente;
import org.elis.autonoleggio.mapper.MessageMapper;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Component
@RequiredArgsConstructor
public class FilterJwt extends OncePerRequestFilter {


    private final TokenUtil tokenUtil;
    private final MessageMapper messageMapper;
    private final ObjectMapper objectMapper;


    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String token = request.getHeader("Authorization");
        if(token != null && token.startsWith("Bearer")){
            token = token.substring(7);
            try {
                System.out.println(LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MM yyy hh:mm:ss"))+"-> token: " + token);
                Utente utente = tokenUtil.getUtenteFromToken(token);
                System.out.println(utente.toString());
                UsernamePasswordAuthenticationToken upat = new UsernamePasswordAuthenticationToken(utente, null, utente.getAuthorities());
                upat.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(upat);
            }
            catch (ExpiredJwtException ex){
                setError(response,HttpStatus.FORBIDDEN,ex.getMessage());
                return;
            }
            catch (JwtException ex){
                setError(response,HttpStatus.UNAUTHORIZED,ex.getMessage());
                return;
            }
        }
        filterChain.doFilter(request, response);
    }

    private void setError(HttpServletResponse response, HttpStatus status, String message) throws IOException {
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        MessageDTO e=messageMapper.toMessageDto(messageMapper.toDoubleAttribute("authorization",message));
        response.getWriter().write(objectMapper.writeValueAsString(e));
    }
}
