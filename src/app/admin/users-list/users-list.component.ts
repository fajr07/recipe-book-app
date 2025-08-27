import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent {

  allUsers:any=[]

  constructor(private api:ApiService){}

  ngOnInit(){
  this.getAllUsers()
  }

  getAllUsers(){
    this.api.allUsersListAPI().subscribe((res:any)=>{
      this.allUsers=res
      console.log(this.allUsers);
      
    })
  }
}
