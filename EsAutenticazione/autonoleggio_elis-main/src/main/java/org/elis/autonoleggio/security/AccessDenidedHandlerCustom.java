package org.elis.autonoleggio.security;

import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.mapper.MessageMapper;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
@AllArgsConstructor
// qui ci vado se l'utente esiste e non ha i diritti
public class AccessDenidedHandlerCustom implements AccessDeniedHandler {

    private final MessageMapper messageMapper;
    private final ObjectMapper objectMapper;
    @Override
    public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException accessDeniedException) throws IOException {
        String header = request.getHeader("User");
        if(header != null) {
            setError(response, HttpStatus.UNAUTHORIZED, "l'utente "+header+" non ha i diritti");
        }else{
            setError(response,HttpStatus.FORBIDDEN, "path non accessibile senza utente loggato");
        }
    }

    private void setError(HttpServletResponse response, HttpStatus status, String message) throws IOException {
        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        MessageDTO e=messageMapper.toMessageDto(messageMapper.toDoubleAttribute("authorization",message));
        response.getWriter().write(objectMapper.writeValueAsString(e));
    }
}
