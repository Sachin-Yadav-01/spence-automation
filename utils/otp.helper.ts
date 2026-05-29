import { authenticator } from 'otplib';

export function generateOTP(secret: string): string {

    return authenticator.generate(secret);

}   