import { AuthService } from './auth.service';
declare class SignUpDto {
    username: string;
    email: string;
    password: string;
}
declare class SignInDto {
    email: string;
    password: string;
}
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    signUp(signUpDto: SignUpDto): Promise<{
        access_token: string;
        user: Partial<import("../users/user.entity").User>;
    }>;
    signIn(signInDto: SignInDto): Promise<{
        access_token: string;
        user: Partial<import("../users/user.entity").User>;
    }>;
}
export {};
