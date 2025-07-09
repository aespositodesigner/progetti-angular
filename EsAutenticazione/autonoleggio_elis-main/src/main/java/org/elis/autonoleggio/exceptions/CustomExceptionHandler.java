package org.elis.autonoleggio.exceptions;

import org.elis.autonoleggio.dtos.response.DoubleAttributeDTO;
import org.elis.autonoleggio.dtos.response.MessageDTO;
import org.elis.autonoleggio.mapper.MessageMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.HttpRequestMethodNotSupportedException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.sql.SQLIntegrityConstraintViolationException;
import java.util.ArrayList;
import java.util.List;

@RestControllerAdvice
@RequiredArgsConstructor
public class CustomExceptionHandler {

    private final MessageMapper mapper;

    @ExceptionHandler({DataIntegrityViolationException.class, SQLIntegrityConstraintViolationException.class})
    public ResponseEntity<MessageDTO> conflictException(Exception e){
        String message = e.getMessage();
        int start = message.indexOf("into") + 5;
        int end = message.indexOf("(");
        try {
            message = message.substring(start, end).trim()+" già presente";
        } catch(StringIndexOutOfBoundsException s){
            message="utente già presente";
        }
        List<DoubleAttributeDTO> errors=new ArrayList<>();
        errors.add(mapper.toDoubleAttribute("body",message));
        return ResponseEntity.status(HttpStatus.CONFLICT).body(mapper.toMessageDto(errors));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<MessageDTO> methodArgumentNotValidException(MethodArgumentNotValidException e){
        List<DoubleAttributeDTO> errors=e.getBindingResult().getFieldErrors().stream().map(mapper::toDoubleAttribute).sorted().toList();
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(mapper.toMessageDto(errors));
    }

    @ExceptionHandler(CustomResponseStatusException.class)
    public ResponseEntity<MessageDTO> customResponseStatusException(CustomResponseStatusException e){
        List<DoubleAttributeDTO> errors=new ArrayList<>();
        errors.add(mapper.toDoubleAttribute(e.getCampo(),e.getMessage()));
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(mapper.toMessageDto(errors));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<MessageDTO> httpMessageNotReadableException(HttpMessageNotReadableException e) {
        List<DoubleAttributeDTO> errors=new ArrayList<>();
        String message=e.getMessage()!=null&&e.getMessage().contains("Required request body is missing")?"inserire il body per la request":e.getMessage();
        errors.add(mapper.toDoubleAttribute("body",message));
        return ResponseEntity.status(HttpStatus.I_AM_A_TEAPOT).body(mapper.toMessageDto(errors));
    }



    @ExceptionHandler(HttpRequestMethodNotSupportedException.class)
    public ResponseEntity<MessageDTO> httpRequestMethodNotSupportedException(HttpRequestMethodNotSupportedException e) {
        List<DoubleAttributeDTO> errors=new ArrayList<>();
        errors.add(mapper.toDoubleAttribute("protocol",e.getMessage()));
        return ResponseEntity.status(HttpStatus.METHOD_NOT_ALLOWED).body(mapper.toMessageDto(errors));
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<MessageDTO> methodArgumentTypeMismatchException(MethodArgumentTypeMismatchException e) {
        List<DoubleAttributeDTO> errors=new ArrayList<>();
        errors.add(mapper.toDoubleAttribute("request",e.getMessage()));
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(mapper.toMessageDto(errors));
    }

}
