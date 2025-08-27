import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  isLoggedin:boolean=false
  loginUsername:string=""

  constructor(private router:Router){}

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem('user')){
      this.isLoggedin=true
      this.loginUsername=JSON.parse(sessionStorage.getItem('user')||"").name.split(" ")[0]
    }else{
      this.isLoggedin=false
      this.loginUsername=""
    }
  }
  logOut(){
    sessionStorage.clear()
    this.loginUsername=""
    this.isLoggedin=false
    this.router.navigateByUrl("/")
  }
}
