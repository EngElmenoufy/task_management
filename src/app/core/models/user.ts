export interface UserResponse {
  statusCode: number;
  data: User;
}

export interface User {
  id: number;
  email: string;
  username: string;
}
