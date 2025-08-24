import { Component, OnInit } from '@angular/core';
import { Usermodel } from '../../Model/user';
import { FormsModule, NgForm } from '@angular/forms';
import { Toast, ToastrService } from 'ngx-toastr';
import { Userservice } from '../../Service/userservice';

@Component({
  selector: 'app-user',
  imports: [FormsModule], //Here we are using Template driven Form
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User implements OnInit {
  userList: Usermodel[] = [];
  editmode: boolean = false;
  user: Usermodel = {
    department: "",
    name: "",
    mobile: "",
    email: "",
    gender: "",
    doj: "",
    city: "",
    salary: 0,
    address: "",
    status: false
  }
  constructor(private user_services: Userservice, private Toasterservices: ToastrService) {
  }
  ngOnInit(): void {
    this.getUserList();

  }
  cityList: string[] = ["Lahore", "Patna", "Mumbai", "Ludhiyana", "Hathua", "Madhubani"];

  deparmentList: string[] = ["Account", "Engineering", "Technology", "Transport", "Tourism"];

  getUserList() {
    0
    this.user_services.getUser().subscribe((res) => {
      this.userList = res;

    })

  }

  onsubmit(form: NgForm): void {
    if(form.valid){
      debugger;
      if (this.editmode) {  //Add Functionality
      debugger;
      this.user_services.upadateData(this.user).subscribe((result) => {
        this.getUserList();
        form.reset();
        this.editmode = false;
        this.Toasterservices.success("User Updated successfully", "success");
      });
    }
    else {  //Update Functionality//--------
      this.user_services.addUser(this.user).subscribe((result) => {
        this.getUserList();
        form.reset();
        this.Toasterservices.success("User added successfully", "success");
      });
      console.log(JSON.stringify(form.value))

    }

    }
    else{
     this.Toasterservices.warning("Please enter all details", "Manadatory");

     return ;

    }
  

  }

  onEdit(userdata: Usermodel) {
    this.user = userdata;
    this.editmode = true;
  }
  onDelete(id: any) {
    const Isconform = confirm('Are you really want to deleted Data ?')
    if (Isconform) {
      this.user_services.deleteData(id).subscribe((res => {
        this.Toasterservices.error("User deleted Successfully", "Deleted");
        this.getUserList();
        this.editmode=false;
      }))
    }
  }
  onResetForm(user:NgForm){
     user.reset();
     this.editmode=false;
     this.getUserList();

  }
}

//https://www.youtube.com/watch?v=8FijmsDi01Y&t=1288s
//https://www.youtube.com/watch?v=8FijmsDi01Y

//ng build --configuration production --aot