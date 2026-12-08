import { AccesToken, Crendentials, User, UserSessionToken} from '/users.resource/user/users.ts';

class AuthService{
  baseUrl: string = 'http://localhost:8080/users';
  static AUTH_PARAM: string = 'auth';

  async authenticate(credentials: Crendentials): Promise<AccesToken> {
    const response = await fetch(`${this.baseUrl}/auth`, {  
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    if(response.status === 401){
      throw new Error('User or password invalid!');
    } 
    const data = await response.json();
    return data;
  }
}

export const useAuth = () => new AuthService();