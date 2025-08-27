import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrl: './recipe-list.component.css'
})
export class RecipeListComponent {

  allRecipes:any=[]
  searchkey:string=""
  
  

  constructor(private api:ApiService){}
   ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.allRecipes=res
      console.log(this.allRecipes);
    })
  }

  deleteRecipe(id:string){
    this.api.deleteRecipeAPI(id).subscribe((res:any)=>{
      this.getAllRecipes()
    })
  }

  editRecipe(recipeData: {
  name: string,
  ingredients: string,
  instructions: string,
  prepTimeMinutes: number,
  cookTimeMinutes: number,
  servings: number,
  difficulty: string,
  cuisine: string,
  caloriesPerServing: number,
  image: string,
  mealType: string
}) {
  const formData = new FormData();
  formData.append('name', recipeData.name);
  formData.append('ingredients', recipeData.ingredients);
  formData.append('instructions', recipeData.instructions);
  formData.append('prepTimeMinutes', recipeData.prepTimeMinutes.toString());
  formData.append('cookTimeMinutes', recipeData.cookTimeMinutes.toString());
  formData.append('servings', recipeData.servings.toString());
  formData.append('difficulty', recipeData.difficulty);
  formData.append('cuisine', recipeData.cuisine);
  formData.append('caloriesPerServing', recipeData.caloriesPerServing.toString());
  formData.append('image', recipeData.image);
  formData.append('mealType', recipeData.mealType);

  // return this.http.put(`/api/recipes/${recipeId}`, formData);
}
}
