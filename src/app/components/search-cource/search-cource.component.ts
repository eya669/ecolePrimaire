import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-search-cource',
  templateUrl: './search-cource.component.html',
  styleUrls: ['./search-cource.component.css']
})
export class SearchCourceComponent implements OnInit {
  searchForm!:FormGroup;
  speciality: string = '';  // Utilisation directe de la spécialité
  teachers: any[] = [];  // Pour stocker les résultats de la recherche
  constructor( private userService:UserService) { }

  ngOnInit(){
  }
  searchTeacherr() {
    const searchObj = { speciality: this.speciality };  // Création de l'objet pour envoyer la spécialité
    this.userService.searchTeacher(searchObj).subscribe(
      (data) => {
        this.teachers = data.search;  // Mets à jour la liste des enseignants trouvés
      },
    
    );
  
}
}

