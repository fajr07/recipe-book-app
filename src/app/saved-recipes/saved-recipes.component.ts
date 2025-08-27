import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { RouterLink } from '@angular/router';
import { ApiService } from '../service/api.service';

@Component({
  selector: 'app-saved-recipes',
  standalone: true,
  imports: [HeaderComponent,RouterLink],
  templateUrl: './saved-recipes.component.html',
  styleUrl: './saved-recipes.component.css'
})
export class SavedRecipesComponent {
  allRecipes:any=[]

  constructor(private api:ApiService){}

  ngOnInit(){
    this.getAllSavedRecipes()
  }

  
  getAllSavedRecipes(){
    this.api.getSavedRecipes().subscribe(res=>{
      this.allRecipes=res
      console.log(this.allRecipes);
    })
  }

  removeRecipe(id:any){
    this.api.removeSavedRecipes(id).subscribe(res=>{
      alert("recipe deleted")
      this.getAllSavedRecipes()
    })
  }
}
