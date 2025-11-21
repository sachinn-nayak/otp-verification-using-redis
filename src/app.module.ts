import { Module } from '@nestjs/common';
import { OtpController } from './otp/otp.controller';
import { OtpService } from './otp/otp.service';

@Module({
  controllers: [OtpController],
  providers: [OtpService],
})
export class AppModule {}
