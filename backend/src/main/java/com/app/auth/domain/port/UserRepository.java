package com.app.auth.domain.port;

import com.app.auth.domain.model.User;

import java.util.Optional;
import java.util.UUID;

/**
 * Port (interface): persistence of User. Domain does not depend on infrastructure.
 */
public interface UserRepository {

    User save(User user);

    Optional<User> findById(UUID id);

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}
