import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-error',
  imports: [],
  templateUrl: './error.html',
  styleUrl: './error.css',
})
export class Error implements OnInit{
  errorMessage = 'An error occurred. Please try again later.';
  ngOnInit(): void {
    console.log(this.errorMessage);
  }
}
