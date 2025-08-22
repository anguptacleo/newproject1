import { Component } from '@angular/core';

import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  
  
  templateUrl: './login.component.html',
 styleUrls: ['./login.component.css']

})
export class LoginComponent {
  loginObj:any ={
    username: 'anushka',
    password: 'anushka'
  }
  constructor(private router: Router) { }

  onLogin(){
    if(this.loginObj.username == "anushka" && this.loginObj.password == "anushka"){
      console.log("Login");
      // this.router.navigate(['/layout/products']);
      this.router.navigate(['home']);
  }
  else{
    alert("Wrong Credentials");
  }

}}