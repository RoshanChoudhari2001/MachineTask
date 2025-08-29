import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeCodePipe } from '../pipe/employee-code.pipe';

@Component({
  selector: 'app-employee-register',
  templateUrl: './employee-register.component.html',
  styleUrls: ['./employee-register.component.css']
})
export class EmployeeRegisterComponent implements OnInit {

  
  constructor(private fb: FormBuilder) { }

  form !: FormGroup;
  ngOnInit(): void {
    this.form = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required]
      ,
      email: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      birthDate :['',Validators.required],
      JoiningDate:['',[Validators.required,this.JoinDateValidator.bind(this)]],
      Deapartment:['', Validators.required],
      subdepartment:['',Validators.required],
      employeeCode:[{value:'',}],
      skills:this.fb.array([],Validators.required)

    })
  }

JoinDateValidator(control: AbstractControl) {
  const birthDate = this.form?.get('birthDate')?.value;
  const joiningDate = control.value;

  if (!birthDate || !joiningDate) return null;

  const birth = new Date(birthDate);
  const join = new Date(joiningDate);

  if (join <= birth) {
    return { invalidJoining: 'Joining Date must be after Birth Date' };
  }

  let ageAtJoining = join.getFullYear() - birth.getFullYear();
  const monthDiff = join.getMonth() - birth.getMonth();
  const dayDiff = join.getDate() - birth.getDate();

if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
  ageAtJoining--;   
}
console.log(ageAtJoining);

  if (ageAtJoining < 23) {
    return { invalidAge: 'Employee must be at least 23 years old at the time of joining' };
  }

  return null;
}


getDepartmentData(event:any){
console.log(event);
const pipe = new EmployeeCodePipe();

const firstname = this.form.value?.firstname;
const lastname = this.form.value?.lastname;

const employeeCode = pipe.transform(firstname, lastname);
         this.form.patchValue({
          Deapartment: event?.department,
          subdepartment: event?.subDepartment,
          employeeCode:employeeCode
         })
}

  onSkillsChange(skillsData: any[]) {
     this.form.setControl('skills', this.fb.array(
    skillsData.map(skill => this.fb.group({
      id: [skill.id],
      skill: [skill.skill, Validators.required],
      additionalNotes: [skill.additionalNotes]
    })),
    Validators.required
  ));

  }
   submit(){
      console.log(this.form.value)
   }

   reset(){
    this.form.reset();
   }
}

