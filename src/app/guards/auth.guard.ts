import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, CanDeactivate, CanMatch, Route, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Mockservice } from '../services/mockservice';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  private router = inject(Router);
  private auth = inject(Mockservice);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    if (this.auth.loggedIn()) {
      return true;
    }
    return this.router.parseUrl('/redirected');
  }
}

@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate {
  private router = inject(Router);
  private auth = inject(Mockservice);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    if (this.auth.loggedIn() && this.auth.isAdmin()) {
      return true;
    }
    return this.router.parseUrl('/redirected');
  }
}

@Injectable({
  providedIn: 'root',
})
export class AdminMatchGuard implements CanMatch {
  private auth = inject(Mockservice);

  canMatch(route: Route): boolean {
    
    return this.auth.isAdmin();
  }
}



@Injectable({
  providedIn: 'root',
})
export class ChildAuthGuard implements CanActivateChild {
  private router = inject(Router);
  private auth = inject(Mockservice);

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    if (this.auth.loggedIn()) {
      return true;
    }
    return this.router.parseUrl('/redirected');
  }
}



export interface CanComponentDeactivate {
  canDeactivate(): boolean | Observable<boolean>;
}

@Injectable({
  providedIn: 'root',
})
export class UnsavedChangesGuard implements CanDeactivate<CanComponentDeactivate> {
  canDeactivate(component: CanComponentDeactivate): boolean | Observable<boolean> {
    return component.canDeactivate();
  }
}
