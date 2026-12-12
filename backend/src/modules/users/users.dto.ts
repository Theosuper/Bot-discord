import { IsNumber } from 'class-validator';

export class ListUsersDto {
  @IsNumber()
  page: number;
}
