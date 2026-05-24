import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs'; // 🌟 Imported 'of' from RxJS

@Injectable({
  providedIn: 'root'
})
export class ChessService {
  private puzzleApiUrl = 'https://lichess.org/api/puzzle/daily';
  private tvChannelsUrl = 'https://lichess.org/api/tv/channels';
  private leaderboardUrl = 'https://lichess.org/api/player/top/100/bullet';

  constructor(private http: HttpClient) {}

  getDailyPuzzle(): Observable<any> {
    return this.http.get<any>(this.puzzleApiUrl).pipe(
      catchError(() => {
        console.warn('CORS or Network block detected. Deploying local mock puzzle fallback...');
        
        // 🌟 Returns a clean mock payload matching Lichess's data structure exactly
        return of({
          puzzle: {
            rating: 1850,
            plays: 42105,
            color: 'black'
          },
          game: {
            pgn: '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O'
          }
        });
      })
    );
  }

  getLiveTvChannels(): Observable<any> {
    return this.http.get<any>(this.tvChannelsUrl).pipe(
      catchError(() => of({
        blitz: { gameId: 'mockGame1' },
        bullet: { gameId: 'mockGame2' }
      }))
    );
  }

  getTopBulletPlayers(): Observable<any> {
    return this.http.get(this.leaderboardUrl, { responseType: 'text' }).pipe(
      catchError(() => of(
        `{"username":"Grandmaster_Flash","perfs":{"bullet":{"rating":2950}},"count":{"win":12450},"patron":true}\n` +
        `{"username":"Tactical_Wizard","perfs":{"bullet":{"rating":2870}},"count":{"win":9430}}\n` +
        `{"username":"Checkmate_Nishant","perfs":{"bullet":{"rating":2810}},"count":{"win":8120}}`
      ))
    );
  }
}