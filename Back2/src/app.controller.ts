import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  @MessagePattern('auth.login')
  login(@Payload() data: { email: string; password: string }) {
    return { token: 'jwt_token_here', user: data.email };
  }

  @MessagePattern('auth.verify')
  verify(@Payload() data: { token: string }) {
    return { valid: true, userId: 1 };
  }
}