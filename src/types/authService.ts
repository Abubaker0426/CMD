// Request type
export interface LoginRequest {
  username: string;
  password: string;
  device_info: string;
}

// Response types
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  message?: string;
  user: {
    id: number;
    role: string;
    username: string;
  };
}