import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async signUp(username: string, email: string, password: string): Promise<{ access_token: string; user: Partial<User> }> {
    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const existingUsername = await this.usersService.findByUsername(username);
    if (existingUsername) {
      throw new ConflictException('Username already taken');
    }

    const passwordHash = await this.usersService.hashPassword(password);
    const user = await this.usersService.create({
      username,
      email,
      passwordHash,
    });

    const payload = { username: user.username, sub: user.id };
    const { passwordHash: _, ...userResult } = user;

    return {
      access_token: this.jwtService.sign(payload),
      user: userResult,
    };
  }

  async signIn(email: string, password: string): Promise<{ access_token: string; user: Partial<User> }> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await this.usersService.validatePassword(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { username: user.username, sub: user.id };
    const { passwordHash, ...userResult } = user;

    return {
      access_token: this.jwtService.sign(payload),
      user: userResult,
    };
  }
}