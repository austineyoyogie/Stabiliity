import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'div',
  imports: [],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css',
  encapsulation: ViewEncapsulation.None
})
export class NotFoundComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    return
  }

}
