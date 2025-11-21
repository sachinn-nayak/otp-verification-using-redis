import { Injectable } from '@nestjs/common';
import { createClient } from 'redis';

@Injectable()
export class OtpService {
    private redis = createClient();

    constructor() {
        this.redis.connect();
    }

    async generateOtp(phone: string) {
        if (!(await this.canRequestOtp(phone))) {
            return {
                success: false,
                message: "Too many OTP requests. Try again after 1 minute.",
            };
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        // store OTP with 120 sec expiry
        await this.redis.setEx(`otp:${phone}`, 120, otp);
        return { phone, otp };
    }

    async verifyOtp(phone: string, otp: string) {
        const storedOtp = await this.redis.get(`otp:${phone}`);
        if (!storedOtp) return { success: false, message: 'OTP expired' };
        if (storedOtp !== otp)
            return { success: false, message: 'Invalid OTP' };
        return { success: true, message: 'OTP verified successfully' };
    }


    async canRequestOtp(phone: string) {
        const key = `otp_count:${phone}`;
        // Increase request count
        const count = await this.redis.incr(key);
        if (count === 1) {
            await this.redis.expire(key, 60); // 60 seconds
        }
        if (count > 3) {
            return false;
        }
        return true;
    }

}
