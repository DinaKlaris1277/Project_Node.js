import jwt from "jsonwebtoken";

const SECRET_KEY = "my_secret_key"; 

export class AuthService {
  generateToken(username: string): string {
    const payload = { username };
    return jwt.sign(payload, SECRET_KEY, { expiresIn: "1d" });
  }

  verifyToken(token: string): any {
        return jwt.verify(token, SECRET_KEY);
  }
}

export default AuthService;

