import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-request',
  templateUrl: './request.component.html',
  styleUrl: './request.component.css'
})
export class RequestComponent {
  allTestimonials:any=[]

  constructor(private api:ApiService){}

  ngOnInit(){
    this.getTestimonials()
  }

  getTestimonials(){
    this.api.getTestimonialAPI().subscribe((res:any)=>{
      this.allTestimonials=res
      console.log(this.allTestimonials);
    })
  }

  updateStatus(id:string,status:string) {
    this.api.updateStatusAPI(id,status).subscribe((res:any)=>{
      this.getTestimonials()
    })
  }
}
