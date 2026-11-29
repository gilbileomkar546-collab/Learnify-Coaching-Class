package com.learnify.exception;
import org.springframework.http.*; import org.springframework.security.access.AccessDeniedException; import org.springframework.dao.DataIntegrityViolationException; import org.springframework.web.bind.MethodArgumentNotValidException; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestControllerAdvice public class GlobalExceptionHandler {
 @ExceptionHandler(ApiException.class) public ResponseEntity<Map<String,Object>> api(ApiException ex){return ResponseEntity.status(ex.getStatus()).body(Map.of("message",ex.getMessage(),"status",ex.getStatus().value()));}
 @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<Map<String,Object>> validation(MethodArgumentNotValidException ex){String message=ex.getBindingResult().getFieldErrors().stream().map(e->e.getField()+": "+e.getDefaultMessage()).findFirst().orElse("Invalid request.");return ResponseEntity.badRequest().body(Map.of("message",message,"status",400));}
 @ExceptionHandler(AccessDeniedException.class) public ResponseEntity<Map<String,Object>> forbidden(AccessDeniedException ex){return ResponseEntity.status(403).body(Map.of("message","You do not have permission to perform this action.","status",403));}
 @ExceptionHandler(DataIntegrityViolationException.class) public ResponseEntity<Map<String,Object>> conflict(DataIntegrityViolationException ex){return ResponseEntity.status(409).body(Map.of("message","This record conflicts with existing data.","status",409));}
 @ExceptionHandler(Exception.class) public ResponseEntity<Map<String,Object>> general(Exception ex){return ResponseEntity.status(500).body(Map.of("message","Something went wrong. Check the server logs.","status",500));}
}
