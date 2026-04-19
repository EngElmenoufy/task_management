import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { User, UserResponse } from 'src/app/core/models/user';
import { AuthService } from 'src/app/core/services/auth.service';
import { UserService } from 'src/app/core/services/user.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly authService = inject(AuthService);
  private readonly taostr = inject(ToastrService);
  private readonly router = inject(Router);

  isLoading: boolean = false;
  userData?: User;

  ngOnInit(): void {
    this.getUserData();
  }

  private getUserData(): void {
    this.isLoading = true;

    this.userService.getUserData().subscribe({
      next: (res: UserResponse) => {
        this.userData = res.data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  onLogout(): void {
    this.authService.removeToken();
    this.taostr.success('You logged out successfully.');
    this.router.navigate(['/login']);
  }
}
