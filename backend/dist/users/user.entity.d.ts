export declare enum UserRole {
    USER = "user",
    ADMIN = "admin"
}
export declare enum UserStatus {
    ONLINE = "online",
    OFFLINE = "offline",
    AWAY = "away"
}
export declare class User {
    id: string;
    username: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    status: UserStatus;
    avatarUrl: string;
    createdAt: Date;
    updatedAt: Date;
}
