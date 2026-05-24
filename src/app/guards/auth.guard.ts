import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Functional Route Security Sentinel. Checks browser local disk partition 
  // storage memory allocation arrays for a mock passport string token before permitting entrance.
  const isAuthenticated = !!localStorage.getItem('chess_session_token');

  if (isAuthenticated) {
    return true; // Token detected, let them enter!
  } else {
    router.navigate(['/login']); // Access denied, route operator straight to entry entrance block
    return false;
  }
};