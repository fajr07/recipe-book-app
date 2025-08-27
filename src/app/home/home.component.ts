import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { RouterLink } from '@angular/router';
import { ApiService } from '../service/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {


  constructor(private api:ApiService){}

  allRecipes:any=[]
  allTestimony:any=[]

  ngOnInit(){
    this.getHomeRecipes()
  }

  getHomeRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipes=res.slice(0,6)
      console.log(this.allRecipes);
    })
  }

  getAllTestimony(){
    this.api.getTestimonialAPI().subscribe((res:any)=>{
      this.allTestimony=res.filter((item:any)=>item.status=='Approved')
      console.log(this.allTestimony);
    })
  }
}

