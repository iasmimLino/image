export class User {
  name?: string;
  email?: string;
  password?: string;
}

export class Crendentials{
  email?: string;
  password?: string;    
}

export class AccesToken{
  accessToken?: string; 
}

export class UserSessionToken{
  name?: string;
  email?: string;
  accessToken?: string;
  expiration?: string;
}
