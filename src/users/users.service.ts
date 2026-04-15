import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users: CreateUserDto[] = [];

  create(dto: CreateUserDto) {
    this.users.push(dto);
    return dto;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    return this.users[id];
  }

  update(id: number, dto: UpdateUserDto) {
    this.users[id] = { ...this.users[id], ...dto };
    return this.users[id];
  }

  remove(id: number) {
    const deleted = this.users[id];
    this.users.splice(id, 1);
    return deleted;
  }
}