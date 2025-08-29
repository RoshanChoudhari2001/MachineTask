import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.css'],
})
export class DepartmentComponent implements OnInit {
  @Output() DepartmentData = new EventEmitter<any>();

  departments = [
    {
      name: 'IT',
      checked: false,
      hasSub: true,
      Subdepartment: [
        { name: 'BACKEND', checked: false },
        { name: 'Frontend', checked: false },
        { name: 'QA', checked: false },
      ],
    },
    {
      name: 'HR',
      checked: false,
      hasSub: true,
      Subdepartment: [
        { name: 'HIRING', checked: false },
        { name: 'Administration', checked: false },
      ],
    },
    {
      name: 'MARKETING',
      checked: false,
      hasSub: false,
      Subdepartment: [],
    },
    {
      name: 'ACCOUNTING',
      checked: false,
      hasSub: false,
      Subdepartment: [],
    },
  ];

  showValidationError = false;

  constructor() {}

  ngOnInit(): void {}

  onDepartmentSelect(selectedDept: any) {
    this.departments.forEach((dept) => {
      dept.checked = dept.name === selectedDept.name;

      // Reset subdepartments if not selected
      if (!dept.checked && dept.Subdepartment) {
        dept.Subdepartment.forEach((sub) => (sub.checked = false));
      }
    });

    this.emitSelection();
  }

 onSubDepartmentToggle(department: any, selectedSub: any) {
  department.Subdepartment.forEach((sub: any) => {
    sub.checked = sub.name === selectedSub.name;
  });

  this.emitSelection();
}


 emitSelection() {
  const selectedDept = this.departments.find((dept) => dept.checked);

  if (!selectedDept) {
    this.showValidationError = true;
    this.DepartmentData.emit(null);
    return;
  }

  const selectedSub = selectedDept.hasSub
    ? selectedDept.Subdepartment.find((sub) => sub.checked)?.name
    : null;

  const isValid = !selectedDept.hasSub || !!selectedSub;

  this.showValidationError = !isValid;

  if (isValid) {
    const output = {
      department: selectedDept.name,
      subDepartment: selectedSub, // single string or null
    };

    console.log(output);
    this.DepartmentData.emit(output);
  } else {
    this.DepartmentData.emit(null);
  }
}

}
