import { Component } from '@angular/core';
import { recipeModel } from '../Model/recipeModel';
import { ApiService } from '../../service/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipes',
  templateUrl: './manage-recipes.component.html',
  styleUrl: './manage-recipes.component.css'
})
export class ManageRecipesComponent {

  recipeDetails:recipeModel={}
  ingredients:any[]=[]
  instructions:any[]=[]
  mealType:any[]=[]

  constructor(private api:ApiService,private router:Router){

  }

  addIngredients(value:string){
    this.ingredients.push(value)
  }
  removeIngredients(value:string){
    this.ingredients=this.ingredients.filter((item:string)=>item!=value)
  }
  addInstructions(value:string){
    this.instructions.push(value)
  }
  removeInstructions(value:string){
    this.instructions=this.instructions.filter((item:string)=>item!=value)
  }
  mealTypeSelect(checkEvent:any){
    if(checkEvent.target.checked){
      !this.mealType.includes(checkEvent.target.name) && this.mealType.push(checkEvent.target.name)
    }else{
      this.mealType=this.mealType.filter((item:string)=>item!=checkEvent.target.name)
    }
  }

  addRecipe() {
    // Assign local values to recipeDetails
    this.recipeDetails.ingredients = this.ingredients;
    this.recipeDetails.instructions = this.instructions;
    this.recipeDetails.mealType = this.mealType;

    // Validation check
    if (
      this.recipeDetails.name &&
      this.recipeDetails.ingredients?.length > 0 &&
      this.recipeDetails.instructions?.length > 0 &&
      this.recipeDetails.prepTimeMinutes &&
      this.recipeDetails.cookTimeMinutes &&
      this.recipeDetails.servings &&
      this.recipeDetails.difficulty &&
      this.recipeDetails.cuisine &&
      this.recipeDetails.caloriesPerServing &&
      this.recipeDetails.image &&
      this.recipeDetails.mealType?.length > 0
    ) {
      alert("Welcome");

      this.api.addRecipeAPI(this.recipeDetails).subscribe({
        next: (res: any) => {
          alert('Recipe added successfully');
          this.router.navigateByUrl('/admin/all-recipes');

          // Reset everything
          this.recipeDetails = {};
          this.ingredients = [];
          this.instructions = [];
          this.mealType = [];
        },
        error: (reason: any) => {
          alert(reason.error || 'Something went wrong');
          this.recipeDetails = {};
          this.ingredients = [];
          this.instructions = [];
          this.mealType = [];
        }
      });

    } else {
      console.log("Form validation failed:", this.recipeDetails);
      alert("Please fill the form completely");
    }
  }
}
