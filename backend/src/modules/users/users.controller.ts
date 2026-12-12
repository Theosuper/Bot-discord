import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller({ path: 'users' })
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get('list')
  listUsers() {
    return this.userService.listUsers();
  }
}
