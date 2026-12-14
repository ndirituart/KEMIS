import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LearnerReport } from '../../components/learner-report/learner-report';

@Component({
  selector: 'app-learners-registered-per-cluster',
  imports: [RouterLink, LearnerReport],
  templateUrl: './learners-registered-per-cluster.html',
  styleUrl: './learners-registered-per-cluster.css'
})
export class LearnersRegisteredPerCluster {}
