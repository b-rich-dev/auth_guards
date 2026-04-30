import { Routes } from '@angular/router';
import { MainContentComponent } from './main-content/main-content.component';
import { Signup } from './components/signup/signup';
import { Login } from './components/login/login';
import { Public } from './components/public/public';
import { Redirected } from './components/redirected/redirected';
import { User } from './components/user/user';
import { Admin } from './components/admin/admin';
import { Private } from './components/private/private';
import { AuthGuard, AdminGuard, AdminMatchGuard, ChildAuthGuard, UnsavedChangesGuard } from './guards/auth.guard';
import { PublicFeaturesComponent } from './components/public/public-features';
import { UserDashboardComponent } from './components/user/user-dashboard';
import { AdminFeaturesComponent } from './components/admin-features/admin-features';
import { ProtectedChildrenComponent } from './components/protected-children/protected-children';
import { ProtectedOverviewComponent } from './components/protected-children/protected-overview';
import { ProtectedMembersComponent } from './components/protected-children/protected-members';
import { UnsavedChangesComponent } from './components/unsaved-changes/unsaved-changes';

export const routes: Routes = [
    { path: '', component:MainContentComponent },
    { path: 'signup', component:Signup },
    { path: 'login', component: Login},

    { 
        path: 'public', 
        component: Public,
        children: [
            { path: 'features', component: PublicFeaturesComponent }
        ]
    },

    { path: 'redirected', component: Redirected},

    { 
        path: 'user', 
        component: User, 
        canActivate: [AuthGuard],
        canActivateChild: [ChildAuthGuard],
        children: [
            { path: 'dashboard', component: UserDashboardComponent }
        ]
    },

    { path: 'private', component: Private, canActivate: [AuthGuard] },
    { path: 'admin', component: Admin, canActivate: [AdminGuard] },

    { path: 'admin-features', component: AdminFeaturesComponent, canMatch: [AdminMatchGuard] },

    {
        path: 'protected',
        component: ProtectedChildrenComponent,
        canActivateChild: [ChildAuthGuard],
        children: [
            { path: 'overview', component: ProtectedOverviewComponent },
            { path: 'members', component: ProtectedMembersComponent }
        ]
    },

    { path: 'settings', component: UnsavedChangesComponent, canDeactivate: [UnsavedChangesGuard] }
];
