import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

export class HellowWorldBean {
  constructor(public message: string) {}
}

@Injectable({
  providedIn: 'root',
})
export class WelcomeDataService {
  constructor(private http: HttpClient) { }

  executeHelloWorldBeanService() {
    return this.http.get<HellowWorldBean>("http://localhost:8080/hello-world-bean");
  }

  executeHelloWorldServiceWithPath(name: string) {
    let basicAuthHeaderString = this.createBasicAuthenticationHttpHeader();
    let headers = new HttpHeaders({
      Authorization: basicAuthHeaderString,
    });
    return this.http.get<HellowWorldBean>(
      `http://localhost:8080/hello-world/path-variable/${name}`

    );
  }

  createBasicAuthenticationHttpHeader() {
    let username = 'Khang';
    let password = '12345';
    let basicAuthHeaderString =
      'Basic ' + window.btoa(username + ':' + password);
    return basicAuthHeaderString;
  }
}
