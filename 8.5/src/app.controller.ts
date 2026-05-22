import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller()
export class AppController {
  constructor(
    @Inject('AUTH_SERVICE') private authClient: ClientProxy,
    @Inject('MAIN_SERVICE') private mainClient: ClientProxy,
  ) {}

  @Post('auth/login')
  async login(@Body() body: { email: string; password: string }) {
    return firstValueFrom(this.authClient.send('auth.login', body));
  }

  @Post('auth/verify')
  async verify(@Body() body: { token: string }) {
    return firstValueFrom(this.authClient.send('auth.verify', body));
  }
}