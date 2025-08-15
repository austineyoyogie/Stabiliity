import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';
import { PageHeaderComponent } from '../../page-header/page-header.component';

@Component({
  selector: 'any',
  imports: [PageHeaderComponent],
  templateUrl: './sys-admin.component.html',
  styleUrl: './sys-admin.component.css',
  encapsulation: ViewEncapsulation.None
})
export class SysAdminComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    return
  }
}
