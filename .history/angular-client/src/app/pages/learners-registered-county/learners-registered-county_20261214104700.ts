import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LearnerReport } from '../../components/learner-report/learner-report';

@Component({
  selector: 'app-learners-registered-county',
  imports: [RouterLink, RouterLinkActive, LearnerReport],
  templateUrl: './learners-registered-county.html',
  styleUrl: './learners-registered-county.css'
})
export class LearnersRegisteredCounty {

}
