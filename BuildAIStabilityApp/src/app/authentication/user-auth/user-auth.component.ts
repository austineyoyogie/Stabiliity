import { AfterViewInit, Component, inject, OnInit, ViewEncapsulation } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, of, startWith } from 'rxjs';
import { LoginState } from '../interface/app-states';
import { DataState } from '../enumerator/data-state';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { FormsModule, NgForm } from '@angular/forms';
import { KeyType } from '../enumerator/key-type';
import { AsyncPipe, NgIf, NgSwitch } from '@angular/common';

@Component({
  selector: 'any',
  imports: [
    FormsModule, 
    NgIf, NgSwitch, AsyncPipe],
  templateUrl: './user-auth.component.html',
  standalone: true,
  styleUrl: './user-auth.component.css',
  encapsulation: ViewEncapsulation.None
})

export class UserAuthComponent implements OnInit, AfterViewInit {
  loginState$: Observable<LoginState> = of({ dataState: DataState.LOADED });
  private phoneSubject = new BehaviorSubject<string | null>(null);
  private emailSubject = new BehaviorSubject<string | null>(null);
  readonly DataState   = DataState;

  private router = inject(Router);
  private authService = inject(AuthService); 
 
  ngOnInit(): void {}
  
  login(loginForm: NgForm): void {
    this.loginState$ = this.authService.login$(loginForm.value.email, loginForm.value.password)
      .pipe(
        map(response => {
          if (response.data?.user.usingMfa) {
            this.phoneSubject.next(response.data?.user.telephone);
            this.emailSubject.next(response.data?.user.email);
            return {
              dataState: DataState.LOADED, isUsingMfa: true, loginSuccess: false,
              telephone: response.data?.user.telephone?.substring(response.data?.user.telephone.length - 4)
            };
          } else {
            localStorage.setItem(KeyType.TOKEN, response.data?.access_token);
            localStorage.setItem(KeyType.REFRESH_TOKEN, response.data?.refresh_token);
            this.router.navigate(['/profile']);
            return { dataState: DataState.LOADED, loginSuccess: true };
          }
        }),
        startWith({ dataState: DataState.LOADING, isUsingMfa: false }),
        catchError((error: string) => {
          return of({ dataState: DataState.ERROR, isUsingMfa: false, loginSuccess: false, error })
        })
      )
  }

  loginPage(): void {
    this.loginState$ = of({ dataState: DataState.LOADED });
  }

  ngAfterViewInit(): void {
    return
  }
}
