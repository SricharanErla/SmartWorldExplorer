package com.travelapp.service;

import com.travelapp.dto.AuthRequest;
import com.travelapp.dto.AuthResponse;
import com.travelapp.dto.RegisterRequest;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(AuthRequest request);
}
