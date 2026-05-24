import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';
  
  // VIEW SWITCH SIGNAL: Toggles layout blocks dynamically on fly between Login and Account Registration
  isSignUpMode: boolean = false;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initializeFormBlueprint();
  }

  /**
   * PRESENTATION SCRIPT POINT: Reactive Form Architecture validation mapping block.
   * Leverages a structural Regular Expression (Regex) to mandate password security logic gates.
   */
  initializeFormBlueprint(): void {
    // SECURITY CONSTRAINT REGEX:
    // (?=.*[A-Z])                 -> Mandates a minimum of one Capitalized letter (caps check)
    // (?=.*[!@#$%^&*(),.?":{}|<>]) -> Mandates a minimum of one special symbol sign configuration
    // .{5,}                       -> Mandates a minimum absolute overall string length of 5 character nodes
    const safetyPasswordPattern = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{5,}$/;

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern(safetyPasswordPattern)]]
    });
  }

  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }

  toggleAuthMode(): void {
    this.isSignUpMode = !this.isSignUpMode;
    this.errorMessage = '';
    this.successMessage = '';
    this.loginForm.reset();
  }

  onAuthSubmit(): void {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please complete validation criteria rules before attempting database entry.';
      return;
    }

    const { email, password } = this.loginForm.value;

    if (this.isSignUpMode) {
      // 📝 USER SIGN UP ROUTINE: Commits user variables directly into mock local storage string segments
      localStorage.setItem('user_registered_email', email);
      localStorage.setItem('user_registered_password', password);

      this.successMessage = 'Account manufactured successfully! Swapping over to main vault gateway...';
      this.errorMessage = '';
      
      // Auto-toggle screen state back to login mode after 2 seconds so they can type their new credentials
      setTimeout(() => {
        this.toggleAuthMode();
      }, 2000);

    } else {
      // 🔐 USER LOGIN ROUTINE: Verifies input match matrix against stored credentials
      const storedEmail = localStorage.getItem('user_registered_email');
      const storedPassword = localStorage.getItem('user_registered_password');

      // FALLBACK BREAKOUT STAGE: If testing a direct pass without account setup, grant mock gateway access
      if (!storedEmail) {
        localStorage.setItem('chess_session_token', 'mock_secure_jwt_token_xyz789');
        this.router.navigate(['/lobby']);
        return;
      }

      if (email === storedEmail && password === storedPassword) {
        localStorage.setItem('chess_session_token', 'mock_secure_jwt_token_xyz789');
        this.router.navigate(['/lobby']);
      } else {
        this.errorMessage = 'Invalid operator email string configuration or credentials mismatch.';
      }
    }
  }

  clearSavedAccounts(): void {
    localStorage.clear();
    this.errorMessage = '';
    this.successMessage = 'Local hardware application storage keys wiped cleanly!';
  }
}