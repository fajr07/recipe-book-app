import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../service/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [HeaderComponent,ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  demoMail:string="cookbook@gmail.com"

  testyMonyForm:FormGroup


  constructor(private fb:FormBuilder,private api:ApiService){
    this.testyMonyForm=this.fb.group({
      name:[''],
      email:[''],
      message:[''],
    })
  }

  addTestiMony(){
    const name=this.testyMonyForm.value.name
    const email=this.testyMonyForm.value.email
    const message=this.testyMonyForm.value.message

    if(name && email && message){
      // api call
      this.api.addTestiMonyAPI({name,email,message}).subscribe(res=>{
        alert("thank You for submitting your valuable feedback")
        this.testyMonyForm.reset()
      })
    }else{
      alert("please fill missing fields")
    }
  }
}
