package com.travelapp.model;

/**
 * User roles used by Spring Security for authorization.
 * Stored as a STRING column in the DB (e.g. "USER", "ADMIN").
 */
public enum Role {
    USER,
    ADMIN,
    MODERATOR
}
