import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';

import { QuizResult } from '@core/models/quiz.model';
import { QuizApiService } from '@core/services/quiz-api.service';
import { QuizSessionStore } from '@core/services/quiz-session.store';

type ScoreBand = 'good' | 'medium' | 'low';

function toScoreBand(score: number): ScoreBand {
  if (score >= 70) {
    return 'good';
  }
  return score >= 40 ? 'medium' : 'low';
}

@Component({
  selector: 'app-results',
  imports: [RouterLink, MatButtonModule, MatIconModule, MatProgressSpinnerModule, TranslatePipe],
  templateUrl: './results.html',
  styleUrl: './results.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Results {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(QuizApiService);
  private readonly store = inject(QuizSessionStore);

  readonly result = signal<QuizResult | null>(null);
  readonly loading = signal(true);
  readonly loadError = signal(false);
  readonly scoreRounded = signal(0);
  readonly scoreBand = signal<ScoreBand>('low');

  constructor() {
    const sessionId = this.route.snapshot.paramMap.get('sessionId')!;
    this.api.getResult(sessionId).subscribe({
      next: result => {
        this.result.set(result);
        const rounded = Math.round(result.scorePercentage);
        this.scoreRounded.set(rounded);
        this.scoreBand.set(toScoreBand(rounded));
        this.loading.set(false);
        this.store.reset();
      },
      error: () => {
        this.loadError.set(true);
        this.loading.set(false);
      },
    });
  }
}
