import { Injectable } from '@nestjs/common';
import { authenticator } from 'otplib';
import { toDataURL } from 'qrcode';

@Injectable()
export class TwoFaService {
  generateSecret(email: string): { secret: string; otpauth: string } {
    const secret = authenticator.generateSecret();
    const otpauth = authenticator.keyuri(email, 'Sentinel API', secret);
    return { secret, otpauth };
  }

  async generateQrCodeDataURL(otpauth: string): Promise<string> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    const result = (await toDataURL(otpauth)) as string;
    return result;
  }

  verifyCode(token: string, secret: string): boolean {
    return authenticator.verify({ token, secret });
  }
}
