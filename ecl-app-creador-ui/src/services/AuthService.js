export class AuthService {
  getUser() {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  saveUser(userData) {
    sessionStorage.setItem('user', JSON.stringify(userData));
  }

  removeUser() {
    sessionStorage.removeItem('user');
  }

  isAuthenticated() {
    const user = this.getUser();
    return user && user.token;
  }

  logout() {
    this.removeUser();
  }
}
