import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // dependency injection
  constructor(private http:HttpClient) { }

  server_url="http://localhost:4000"

  getAllRecipeAPI(){
    return this.http.get(`${this.server_url}/all-recipes`)
  }

  // addtestimony
  addTestiMonyAPI(reqBody:any){
    return this.http.post(`${this.server_url}/add-testimony`,reqBody)
  }
  // registerAPI
  registerAPI(reqBody:any){
    return this.http.post(`${this.server_url}/register`,reqBody)
  }
  // loginAPI
  loginAPI(reqBody:any){
    return this.http.post(`${this.server_url}/login`,reqBody)
  }
  // appendToken()-reqHeader
  appendToken(){
    const token=sessionStorage.getItem("token")
    let headers=new HttpHeaders()
    headers=headers.append("Authorization",`Bearer ${token}`)
    return{headers}
  }
  // getArecipeAPI
  getArecipeAPI(id:string){
    return this.http.get(`${this.server_url}/view/${id}/recipe`,this.appendToken())
  }
  // getArecipeAPI
  getRelatedRecipeAPI(cuisine:string){
    return this.http.get(`${this.server_url}/related-recipes?cuisine=${cuisine}`,this.appendToken())
  }
  // downloadRecipeAPI
  downloadRecipeAPI(id:string,recipeDetails:any){
    return this.http.post(`${this.server_url}/downloads/${id}`,recipeDetails,this.appendToken())
  }
  // downloadRecipeAPI
  saveRecipeAPI(recipeDetails:any){
    return this.http.post(`${this.server_url}/recipe/save`,recipeDetails,this.appendToken())
  }
  // getSavedRecipes
  getSavedRecipes(){
    return this.http.get(`${this.server_url}/saved-recipes`,this.appendToken())
  }
  // removeSavedRecipes
  removeSavedRecipes(id:any){
    return this.http.delete(`${this.server_url}/recipe/${id}/remove`,this.appendToken())
  }




  // getAllTestimonyAPI
  getTestimonialAPI(){
    return this.http.get(`${this.server_url}/all-testimonials`)
  }
  // UpdateStatusAPI
  updateStatusAPI(id:string,status:string){
    return this.http.get(`${this.server_url}/all-testimonial/${id}?status=${status}`,this.appendToken())
  }
  // allDownloadListAPI
  allDownloadListAPI(){
    return this.http.get(`${this.server_url}/all-downloads`,this.appendToken())
  }
  // allUsersListAPI
  allUsersListAPI(){
    return this.http.get(`${this.server_url}/all-users`,this.appendToken())
  }
   // addRecipeAPI
  addRecipeAPI(recipeDetails:any){
    return this.http.post(`${this.server_url}/recipes/add`,recipeDetails,this.appendToken())
  }
  // deleteRecipeAPI
  deleteRecipeAPI(id:string){
    return this.http.delete(`${this.server_url}/recipes/${id}/delete`,this.appendToken())
  }
}
