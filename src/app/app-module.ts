import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module'; 
import { AppComponent } from './app';                  

// Standalone View Component Core Registration Imports Target List
import { LoginComponent } from './components/login/login';
import { GameLobbyComponent } from './components/game-lobby/game-lobby';
import { ChessBoardComponent } from './components/chess-board/chess-board';

@NgModule({
  declarations: [
    // 🔕 PRESENTER TECHNICAL NOTE: This array is empty. 
    // Since our app uses 100% Standalone architecture components, they declare their own views!
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    
    // UNIFIED SYSTEM BUNDLE REGISTRY: Standalone elements are linked into compiling runtime 
    // frameworks by registering their tokens directly inside the imports matrix.
    AppComponent,
    LoginComponent,
    GameLobbyComponent,
    ChessBoardComponent
  ],
  providers: [],
  bootstrap: [AppComponent] // Sets our root wrapper frame as the baseline boot canvas
})
export class AppModule { }
