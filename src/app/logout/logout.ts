import { Component } from '@angular/core';
import { HardcodedAuthenticationService } from '../service/hardcoded-authentication-service';
import { BasicAuthenticationService } from '../service/basic-authentication-service';

@Component({
  selector: 'app-logout',
  imports: [],
  templateUrl: './logout.html',
  styleUrl: './logout.css',
})
export class Logout {
  constructor(private basicAuthenticationService: BasicAuthenticationService) { } 

  ngOnInit() {
    this.basicAuthenticationService.logout();
  }
}
