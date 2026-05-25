package com.example.register.auth.config;

import com.example.register.auth.config.services.JwtService;
import io.jsonwebtoken.ExpiredJwtException; // 🎯 Token Expire Exception ဖမ်းရန် Import တိုးထားပါသည်
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;

@Component
@RequiredArgsConstructor
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String path = request.getRequestURI();

        if (path.startsWith("/api/auth/login") || path.startsWith("/api/auth/register")) {
            filterChain.doFilter(request, response);
            return;
        }

        String authHeader = request.getHeader("Authorization");
        String token = null;
        String username = null;

        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                token = authHeader.substring(7);

                if (jwtService.validateToken(token)) {
                    username = jwtService.extractUsername(token);
                }
            }

            if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                        username, null, Collections.emptyList()
                );
                SecurityContextHolder.getContext().setAuthentication(authToken);
            }

            // အားလုံးအောင်မြင်ပါက ပုံမှန်အတိုင်း ရှေ့ဆက်သွားခိုင်းမည်
            filterChain.doFilter(request, response);

        } catch (ExpiredJwtException e) {
            // 🎯 ၃။ Token သက်တမ်းကုန်သွားပါက Next.js က ဖမ်းရလွယ်စေရန် 401 Status နှင့် JSON Response ချက်ချင်း ပစ်ပေးခြင်း
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED); // HTTP 401
            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");

            // Next.js ဘက်က error.response.data.message အတိုင်း ဖတ်လို့ရအောင် ကွက်တိ JSON ပုံစံဖြင့် ရေးပေးခြင်း
            response.getWriter().write("{\"status\": \"Fail\", \"message\": \"Token has expired. Please login again.\"}");

            return;

        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_FORBIDDEN); // HTTP 403
            return;
        }
    }
}