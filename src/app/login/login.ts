import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HardcodedAuthenticationService } from '../service/hardcoded-authentication-service';
import { CommonModule } from '@angular/common';
import { dateTimestampProvider } from 'rxjs/internal/scheduler/dateTimestampProvider';
import { BasicAuthenticationService } from '../service/basic-authentication-service';


@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{

  username = 'in28minutes';
  password = 'dummy';
  errorMessage = 'Invalid credentials';
  inValidLogin = false;

  constructor(
    private router: Router,
    private hardcodedAuthenticationService: HardcodedAuthenticationService,
    private basicAuthenticationService: BasicAuthenticationService 
  ) {}

  ngOnInit(): void {
  }

  handleLogin(): void {
    if (this.hardcodedAuthenticationService.authenticate(this.username, this.password)) {
      this.router.navigate(['welcome', this.username]);
      this.inValidLogin = false;
    } else{
      this.inValidLogin = true;
    }
  }

  handleJWTAuthLogin(): void { 
    this.basicAuthenticationService.executeJWTAuthenticationService(this.username, this.password)
        .subscribe({
          next: data => {
            console.log(data);
            this.router.navigate(['welcome', this.username]);
            this.inValidLogin = false;
          },
          
          error: error => {
            console.log(error);
            this.inValidLogin = true;
          }
        });
  }
}
