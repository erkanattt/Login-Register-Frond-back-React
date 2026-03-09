package com.app.auth.domain.port;

import com.app.auth.domain.model.User;

/**
 * Port: token generation/validation. Domain defines the contract.
 */
public interface TokenProvider {

    String generateToken(User user);

    String extractSubject(String token);

    boolean isValid(String token);
}
