import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employeeCode'
})
export class EmployeeCodePipe implements PipeTransform {

  transform(firstname: string, lastname: string): string {
    if (!firstname || !lastname) return '';
     
    const firstpart = firstname.substring(0,3).toUpperCase();
        const lastpart = lastname.substring(0,4).toUpperCase();
        const randomNum = Math.floor(100000 + Math.random() * 900000);

    return `${firstpart}_${lastpart}_${randomNum}`;
  }

}
