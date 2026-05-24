import { HttpInterceptorFn } from '@angular/common/http';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  // TALKING POINT: Functional Network Middleware. Intercepts EVERY outgoing application network packet.
  const token = localStorage.getItem('chess_session_token') || 'mock_guest_token_12345';

  // ASYMMETRIC CLONING RULE: HTTP requests are structurally immutable. We cannot alter them directly.
  // We clone the request envelope and stamp a cryptographic Bearer Token string onto its HTTP Header metadata.
  const authenticatedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  // Pass the stamped request down the network pipeline to the browser engine execution track
  return next(authenticatedRequest);
};