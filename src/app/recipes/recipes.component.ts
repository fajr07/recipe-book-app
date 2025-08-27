import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { ApiService } from '../service/api.service';
import { FormsModule } from '@angular/forms'
import { SearchPipe } from '../pipes/search.pipe';
import {NgxPaginationModule} from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [HeaderComponent,FormsModule,SearchPipe,NgxPaginationModule],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent {

  allRecipes:any=[]
  dummyRecipes:any=[]
  searchkey:string=""
  p:number=1


  constructor(private api:ApiService,private router:Router){}

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipes=res
      this.dummyRecipes=this.allRecipes
      console.log(this.allRecipes);
    })
  }


  filterRecipes(key:string,value:string){
    this.allRecipes=this.dummyRecipes.filter((item:any)=>item[key].includes(value))
  }

  viewRecipe(recipeId:string){
    if(sessionStorage.getItem("token")){
      this.router.navigateByUrl(`view/${recipeId}/recipe`)
    }else{
      alert("please login to explore our recipes...")
    }
  }
}
