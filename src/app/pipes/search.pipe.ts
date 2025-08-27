import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true
})
export class SearchPipe implements PipeTransform {

  transform(allRecipes: any[], searchkey: string): any[] {
    const result:any=[]

    if(!allRecipes||searchkey==""){
      return allRecipes
    }
    allRecipes.forEach((item)=>{
      if(item["name"].toLowerCase().includes(searchkey.toLowerCase())){
        result.push(item)
      }
    })

    return result;
  }

}
