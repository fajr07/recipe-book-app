import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';
import { Router } from '@angular/router';
import * as Highcharts from 'highcharts';
import { title } from 'process';
import { text } from 'stream/consumers';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  userCount:number=0
  downloadCount:number=0
  requestCount:number=0
  recipeCount:number=0
  isSidebarOpen:boolean=true
  selected=new Date()
  Highcharts: typeof Highcharts = Highcharts;
  chartOptions={}

  constructor(private api:ApiService,private router:Router){
    this.chartOptions={
      Chart:{
        type:'bar'
      },
      title:{
        text:"analysis of download Recipes Based on Cuisine",
        align:"left"
      },
      xAxis:{
        type:"category"
      },
      yAxis:{
        title:{
          text:"total download recipe count"
        }
      },
      legend:{
        enabled:false
      },
      credits:{
        enabled:false
      },
      series:[{
        name:'cuisine',
        colorByPoint:true,
        type:'bar',
        data:[
          {
            name:"Italian",
            y:4
          },
          {
            name:"Asian",
            y:3
          },
          {
            name:"American",
            y:1
          },
          {
            name:"Mexican",
            y:2
          },
        ]
      }]
    }
  }

  ngOnInit(){
    this.getAllUsers()
    this.getDownloadCount()
    this.getRecipesCount()
    this.getrequestCount()
  }

  getAllUsers(){
    this.api.allUsersListAPI().subscribe((res:any)=>{
      this.userCount=res.length
    })
  }
  getDownloadCount(){
    this.api.allDownloadListAPI().subscribe((res:any)=>{
      this.downloadCount=res.length
    })
  }
  getRecipesCount(){
    this.api.getAllRecipeAPI().subscribe((res:any)=>{
      this.recipeCount=res.length
    })
  }
  getrequestCount(){
    this.api.getTestimonialAPI().subscribe((res:any)=>{
      this.requestCount=res.filter((item:any)=>item.status=="pending").length
    })
  }
  menuBtnClick(){
    this.isSidebarOpen=!this.isSidebarOpen
  }
  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }
}
