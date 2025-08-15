import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'header',
  imports: [RouterLink],
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.css',
  encapsulation: ViewEncapsulation.None
})
export class PageHeaderComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    return
  }
}
