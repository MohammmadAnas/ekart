package com.infy.ekart.gateway.ekartgateway.utility;

import java.nio.charset.StandardCharsets;
import java.util.List;

import org.apache.commons.logging.Log;
import org.apache.commons.logging.LogFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.core.io.buffer.DataBuffer;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import io.jsonwebtoken.ExpiredJwtException;
import reactor.core.publisher.Mono;

@Component
public class JwtAuthFilter implements GlobalFilter, Ordered {

	@Autowired
	private JwtUtil jwtUtil;

	private static final Log logger = LogFactory.getLog(JwtAuthFilter.class);

	private static final List<String> OPEN_URLS = List.of("/Ekart/customer-api/login", "/Ekart/customer-api/register");

	@Override
	public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
		String path = exchange.getRequest().getURI().getPath();

		// 🔎 Temporary log of all headers
		exchange.getRequest().getHeaders().forEach((k, v) -> logger.info("Header: " + k + " = " + v));

		// Skip token verification for login and register
		if (OPEN_URLS.stream().anyMatch(path::equals)) {
			return chain.filter(exchange);
		}

		String authHeader = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);

		// If no token is provided
		if (authHeader == null || !authHeader.startsWith("Bearer ")) {
			return writeErrorResponse(exchange, HttpStatus.UNAUTHORIZED, "Access Denied: Please provide token");
		}

		String token = authHeader.substring(7);
		try {
			if (!jwtUtil.validateToken(token)) {
				return writeErrorResponse(exchange, HttpStatus.UNAUTHORIZED,
						"Token is invalid: Login again to get new token");
			}
		} catch (ExpiredJwtException e) {
			return writeErrorResponse(exchange, HttpStatus.UNAUTHORIZED,
					"Token has expired. Please login again to get new token.");
		}

		// Token is valid, extract email and pass downstream
		String email = jwtUtil.extractEmail(token);
		var modifiedRequest = exchange.getRequest().mutate().header("Ekart-User-Email", email).build();

		return chain.filter(exchange.mutate().request(modifiedRequest).build());
	}

	// Helper method for readable error message
	private Mono<Void> writeErrorResponse(ServerWebExchange exchange, HttpStatus status, String message) {
		logger.warn("JWT validation failed: " + message);
		exchange.getResponse().setStatusCode(status);
		exchange.getResponse().getHeaders().setContentType(MediaType.APPLICATION_JSON);
		String body = String.format("{\"error\": \"%s\", \"status\": %d}", message, status.value());
		DataBuffer buffer = exchange.getResponse().bufferFactory().wrap(body.getBytes(StandardCharsets.UTF_8));
		return exchange.getResponse().writeWith(Mono.just(buffer));
	}

	@Override
	public int getOrder() {
		return -1;
	}
}
