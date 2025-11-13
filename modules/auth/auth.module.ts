import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigurationService } from '../../config/configuration.service';
import { AuthService } from './application/auth.service';

import { UsersModule } from '../users/users.module';
import { TwoFaService } from './application/two-fa.service';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { LocalStrategy } from './infrastructure/strategies/local.strategy';
import { AuthController } from './presentation/auth.controller';
import { TwoFaGuard } from './presentation/guards/two-fa.guard';
import { TwoFaController } from './presentation/two-fa.controller';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigurationService) => ({
        secret: configService.jwt.secret,
        signOptions: { expiresIn: configService.jwt.expiresIn },
      }),
      inject: [ConfigurationService],
    }),
  ],
  providers: [
    AuthService,
    TwoFaService,
    LocalStrategy,
    JwtStrategy,
    TwoFaGuard,
  ],
  controllers: [AuthController, TwoFaController],
  exports: [AuthService],
})
export class AuthModule {}
