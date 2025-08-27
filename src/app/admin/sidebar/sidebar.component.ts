import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';



@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {

  requestCount:number=0

  constructor(private api:ApiService){}
  ngOnInit(){
    this.getrequestCount()
  }

  getrequestCount(){
    this.api.getTestimonialAPI().subscribe((res:any)=>{
      this.requestCount=res.filter((item:any)=>item.status=="pending").length
    })
  }
}
