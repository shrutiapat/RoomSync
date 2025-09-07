import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<{
        id: string;
        username: string;
        email: string;
        role: import("./user.entity").UserRole;
        status: import("./user.entity").UserStatus;
        avatarUrl: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
