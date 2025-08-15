import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserAuthComponent } from './authentication/user-auth/user-auth.component';
import { UserAccountComponent } from './authentication/user-account/user-account.component';
import { UserProfileComponent } from './authentication/user-profile/user-profile.component';
import { SysAdminComponent } from './authentication/sys-admin/sys-admin.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'signin', title: "Auth", component: UserAuthComponent },
  { path: 'create', title: "Create", component: UserAccountComponent },
  { path: 'profile', title: "Profile", component: UserProfileComponent },
  { path: 'admin', title: "Admin Panel", component: SysAdminComponent },
  { path: '404',title: "NotFound",  component: NotFoundComponent },
  { path: '**', redirectTo: '/404'}
];