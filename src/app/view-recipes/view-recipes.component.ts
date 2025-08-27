import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../service/api.service';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  selector: 'app-view-recipes',
  standalone: true,
  imports: [HeaderComponent,RouterLink],
  templateUrl: './view-recipes.component.html',
  styleUrl: './view-recipes.component.css'
})
export class ViewRecipesComponent {

  id:string=""
  recipe:any={}
  allRelatedRecipe:any=[]


  constructor(private api:ApiService,private activateRoute:ActivatedRoute){}

  ngOnInit(){
    this.activateRoute.params.subscribe((res:any)=>{
      this.id=res.id
      // console.log(this.id);
      this.getRecipe(this.id)
    })
  }

  getRecipe(id:string){
    this.api.getArecipeAPI(id).subscribe((res:any)=>{
      this.recipe=res
      console.log(this.recipe);
      this.getRelatedRecipes(res.cuisine)
      
    })
  }
  getRelatedRecipes(cuisine:string){
    this.api.getRelatedRecipeAPI(cuisine).subscribe((res:any)=>{
      if(res.length>1){
        this.allRelatedRecipe=res.filter((item:any)=>item.name!=this.recipe.name)
        console.log(this.allRelatedRecipe);
        
      }
    })
  }

  addDownloadRecipe(){
    const recipeDetails={
      name:this.recipe.name,
      cuisine:this.recipe.cuisine
    }
    this.api.downloadRecipeAPI(this.id,recipeDetails).subscribe((res:any)=>{
      console.log(res);
      alert("recipe downloaded")
      this.generatePdf()
    })
  }

  generatePdf(){
    let pdf=new jsPDF()
    pdf.setFontSize(16)
    pdf.setTextColor('red')
    pdf.text(this.recipe.name,10,10)
    pdf.setFontSize(12)
    pdf.setTextColor('black')
    pdf.text(`Cuisine:${this.recipe.Cuisine}`,10,20)
    pdf.text(`Cuisine:${this.recipe.servings}`,10,25)
    pdf.text(`Cuisine:${this.recipe.difficulty}`,10,30)
    pdf.text(`Cuisine:${this.recipe.prepTimeMinutes}`,10,35)
    pdf.text(`Cuisine:${this.recipe.cookTimeMinutes}`,10,40)
    pdf.text(`Cuisine:${this.recipe.caloriesPerServing}`,10,45)
    // ingredients instructions
    let head=[["Ingredients Needed","Cooking Instructions"]]
    let body:any=[]
    body.push([this.recipe.ingredients,this.recipe.instructions])
    autoTable(pdf,{head,body,startY:50})
    pdf.output('dataurlnewwindow')
    pdf.save('recipe.pdf')
  }

  saveRecipe(){
    const{_id,name,cuisine,image}=this.recipe
    this.api.saveRecipeAPI({id:_id,name,cuisine,image}).subscribe({
      next:((res:any)=>{
        alert("Recipe added to your saved collection")
      }),
      error:(reason:any)=>{
        alert(reason.error)
      }
    })
  }
}
