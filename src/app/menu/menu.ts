import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { HardcodedAuthenticationService } from '../service/hardcoded-authentication-service';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
    isuserloggedin: boolean = false;

  constructor(public hardcodedAuthenticationService 
    : HardcodedAuthenticationService) { }

  ngOnInit() {
    this.isuserloggedin = this.hardcodedAuthenticationService.isUserLoggedIn();
  }

}
