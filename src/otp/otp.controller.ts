import { Body, Controller, Post } from '@nestjs/common';
import { OtpService } from './otp.service';

@Controller('otp')
export class OtpController {
    constructor( private otpService:OtpService) {}

  @Post('generate')
  generate(@Body() body: { phone: string }) {
    return this.otpService.generateOtp(body.phone);
  }


    @Post('verify')
    async verifyOtp(
        @Body() body: {phone: string, otp: string}
    ) {
        return this.otpService.verifyOtp(body.phone, body.otp);
    }
}

