import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './common/database/database.module';
import { ConfigurationModule } from './config/configuration.module';
import { AuthModule } from './modules/auth/auth.module';
import { ConsultaModule } from './modules/consultas/consulta.module';
import { CorseModule } from './modules/corses/corse.module';
import { HospitalModule } from './modules/hospitales/hospital.module';
import { MedicoModule } from './modules/medicos/medico.module';
import { MedidaModule } from './modules/medidas/medida.module';
import { PacienteModule } from './modules/pacientes/paciente.module';
import { SesionModule } from './modules/sesiones/sesion.module';
import { TipoCorseModule } from './modules/tipos-corse/tipoCorse.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ 
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      ignoreEnvFile: process.env.NODE_ENV === 'production',
    }),
    ConfigurationModule,
    DatabaseModule,
    UsersModule,
    DatabaseModule,
    AuthModule,
    HospitalModule,
    TipoCorseModule,
    CorseModule,
    PacienteModule,
    MedicoModule,
    SesionModule,
    MedidaModule,
    ConsultaModule,
  ],
})
export class AppModule {}
