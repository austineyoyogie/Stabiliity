import { AfterViewInit, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { PageHeaderComponent } from '../page-header/page-header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'any',
  imports: [PageHeaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  standalone: true,
  encapsulation: ViewEncapsulation.None
})
export class DashboardComponent implements OnInit, AfterViewInit {
  
  ngOnInit(): void {
    return
  }

  
  ngAfterViewInit(): void {
    return
  }

}
