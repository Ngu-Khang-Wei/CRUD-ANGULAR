import { Component, } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WelcomeDataService } from '../service/data/welcome-data-service';


@Component({
  selector: 'app-welcome',
  imports: [RouterLink],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome{
    message : string = 'Welcome 1';
    name : string = '';
    welcomeMessageFromService : string = '';

    constructor(
      private route : ActivatedRoute,
      private service: WelcomeDataService
    ) {

    }

    ngOnInit(): void {
      this.name = this.route.snapshot.params['name'];
    }

    getWelcomeMessageWithParameter() {
      this.service.executeHelloWorldServiceWithPath(this.name).subscribe({
        next: (response) => this.handleSuccessfulResponse(response),
        error: (error) => this.handleErrorResponse(error)
      });
    }

    getWelcomeMessage() {
      this.service.executeHelloWorldBeanService().subscribe({
        next: (response) => this.handleSuccessfulResponse(response),
        error: (error) => this.handleErrorResponse(error)
      });
    }

    handleSuccessfulResponse(response: any) {
      this.welcomeMessageFromService = response.message;
      console.log(response.message);
    }

    handleErrorResponse(error: any) {
      this.welcomeMessageFromService = error.error.message;
    }
}
