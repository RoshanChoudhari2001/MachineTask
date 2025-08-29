import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SkillServiceService } from './skill-service.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
  @Output() SkillSDAta = new EventEmitter<any[]>(); 

  skillform!: FormGroup;
  skillList: any[] = [];
  SelectedName: any = '';
  SelectedNotes: any = '';
  editIndex: number | null = null; 
  private idCounter = 1;

  constructor(private fb: FormBuilder, private skillService: SkillServiceService) { }

  ngOnInit(): void {
    this.skillform = this.fb.group({
      skills: this.fb.array([])
    });

    this.skillService.getSkills().subscribe(data => {
      this.skillList = data;
    });
  }

  createskill(skill: string, notes: string, id: number) {
    return this.fb.group({
      id: [id],
      skill: [skill, Validators.required],
      additionalNotes: [notes]
    });
  }

  get skillarray() {
    return this.skillform.get('skills') as FormArray;
  }

  addOrUpdateSkill() {
    if (!this.SelectedName) return;

    if (this.editIndex !== null) {
      this.skillarray.at(this.editIndex).patchValue({
        skill: this.SelectedName,
        additionalNotes: this.SelectedNotes
      });
      this.editIndex = null;
    } else {
      this.skillarray.push(this.createskill(this.SelectedName, this.SelectedNotes, this.idCounter++));
    }

    this.SelectedName = '';
    this.SelectedNotes = '';

    this.emitSkills();
  }

  editSkill(index: number) {
    const skill = this.skillarray.at(index).value;
    this.SelectedName = skill.skill;
    this.SelectedNotes = skill.additionalNotes;
    this.editIndex = index;
  }

  removeskill(index: number) {
    if (this.skillarray.length > 1) {
      this.skillarray.removeAt(index);
      this.emitSkills();
    }
  }

  emitSkills() {
    const formattedSkills = this.skillarray.value.map((s: any) => ({
      id: s.id,
      skill: s.skill,
      additionalNotes: s.additionalNotes
    }));
    this.SkillSDAta.emit(formattedSkills);
  }
}
