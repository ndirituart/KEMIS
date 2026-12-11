import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-learner-transfer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './learner-transfer.html',
  styleUrl: './learner-transfer.css'
})
export class LearnerTransfer {
  showSearchModal = false;
  searchUli = '';
  isSearching = false;

  foundLearner: any = null;

  //This was the wrote API endpoint: http://localhost:5215/api/Learners/institution/${institutionId} 
    // We are looking for a learner who  is NOT In our school, is in any other school. In Learner Controller, 
    // there is a method to search learner by uli, I will use that

  openSearchModal() {
    this.showSearchModal = true;
    this.searchUli = '';
    this.foundLearner = null;
  }

  closeSearchModal() {
    this.showSearchModal = false;
    this.foundLearner = null;
  }

  searchLearner() {
    if (!this.searchUli.trim()) return;

    this.isSearching = true;

    //  DUMMY DATA: Simulating fetching a learner from Jonte School (Kisii)
    setTimeout(() => {
      this.isSearching = false;
      if (this.searchUli === 'KEN202645OLLFSFD0-7') {
        this.foundLearner = {
          firstName: 'Samuel',
          middleName: 'Njoroge',
          lastName: 'Kimani',
          uli: 'KEN202645OLLFSFD0-7',
          currentSchool: 'Jonte School',
          county: 'Kisii',
          subCounty: 'Masaba south',
          grade: 'Grade 6'
        };
      } else {
        alert('Learner not found. Try ULI: KEN202645OLLFSFD0-7');
      }
    }, 800);
  }

  requestTransfer() {
    alert(`Transfer request sent to ${this.foundLearner.currentSchool} for ${this.foundLearner.firstName}.`);
    this.closeSearchModal();
  }
}
