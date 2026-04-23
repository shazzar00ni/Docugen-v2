import {ChangeDetectionStrategy, Component, signal, inject, afterNextRender} from '@angular/core';
import {ReactiveFormsModule, FormBuilder, Validators, FormGroup} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import { animate, stagger } from 'motion';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private fb = inject(FormBuilder);
  
  waitlistForm: FormGroup;
  isSubmitted = signal(false);
  isLoading = signal(false);

  constructor() {
    this.waitlistForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      role: ['Business Owner', [Validators.required]],
    });

    afterNextRender(() => {
      this.animateHero();
    });
  }

  animateHero() {
    const heroElements = document.querySelectorAll('.animate-on-load');
    if (heroElements.length > 0) {
      animate(
        heroElements,
        { opacity: [0, 1], y: [20, 0] },
        {
          delay: stagger(0.1),
          duration: 0.8,
          ease: "easeOut"
        }
      );
    }

    const featureCards = document.querySelectorAll('.feature-card');
    if (featureCards.length > 0) {
      animate(
        featureCards,
        { opacity: [0, 1], scale: [0.95, 1] },
        {
          delay: stagger(0.15),
          duration: 0.6,
          ease: "easeOut"
        }
      );
    }
  }

  onSubmit() {
    if (this.waitlistForm.valid) {
      this.isLoading.set(true);
      // Simulate API call
      setTimeout(() => {
        this.isLoading.set(false);
        this.isSubmitted.set(true);
      }, 1500);
    }
  }
}
