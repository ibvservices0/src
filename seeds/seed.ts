/* eslint-disable @typescript-eslint/no-unused-vars */
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { createSeedTypeOrmConfig } from '../common/database/database.config';
import { ConfigurationService } from '../config/configuration.service';
import { CorseOrmEntity } from '../modules/corses/infrastructure/corse.orm-entity';
import { HospitalOrmEntity } from '../modules/hospitales/infrastructure/hospital.orm-entity';
import { MedicoOrmEntity } from '../modules/medicos/infrastructure/medico.orm-entity';
import { MedidaOrmEntity } from '../modules/medidas/infrastructure/medida.orm-entity';
import { PacienteOrmEntity } from '../modules/pacientes/infrastructure/paciente.orm-entity';
import { SesionOrmEntity } from '../modules/sesiones/infrastructure/sesion.orm-entity';
import { TipoCorseOrmEntity } from '../modules/tipos-corse/infrastructure/tipoCorse.orm-entity';
import { UserOrmEntity } from '../modules/users/infrastructure/user.orm-entity';

// Crear DataSource usando la configuración centralizada
function createSeedDataSource(): DataSource {
  const configService = new ConfigService();
  const configurationService = new ConfigurationService(configService);

  const dataSourceOptions = createSeedTypeOrmConfig(configurationService);
  return new DataSource(dataSourceOptions);
}

async function seed() {
  const dataSource = createSeedDataSource();
  await dataSource.initialize();

  // Limpia todas las tablas con TRUNCATE ... CASCADE
  await dataSource.query(
    'TRUNCATE TABLE "medidas", "sesiones", "medicos", "pacientes", "corses", "tipos_corse", "hospitales", "users" RESTART IDENTITY CASCADE;',
  );

  // #region >> Hospitales de la Comunidad Valenciana
  const hospitalClinicoUniversitarioValencia = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Clínico Universitario de Valencia',
      hospital_alias: 'Clínico Valencia',
      hospital_ciudad: 'Valencia',
    });
  const hospitalUniversitarioLaFe = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Universitario La Fe',
      hospital_alias: 'La Fe',
      hospital_ciudad: 'Valencia',
    });
  const hospitalGeneralUniversitarioValencia = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital General Universitario de Valencia',
      hospital_alias: 'General Valencia',
      hospital_ciudad: 'Valencia',
    });
  const hospitalUniversitarioDoctorPeset = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Universitario Doctor Peset',
      hospital_alias: 'Doctor Peset',
      hospital_ciudad: 'Valencia',
    });
  const hospitalManises = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de Manises',
      hospital_alias: 'Manises',
      hospital_ciudad: 'Manises',
    });
  const hospitalGeneralUniversitarioAlicante = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital General Universitario de Alicante',
      hospital_alias: 'General Alicante',
      hospital_ciudad: 'Alicante',
    });
  const hospitalUniversitarioSanJuanAlicante = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Universitario San Juan de Alicante',
      hospital_alias: 'San Juan Alicante',
      hospital_ciudad: 'San Juan de Alicante',
    });
  const hospitalUniversidadElche = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Universidad de Elche',
      hospital_alias: 'Universidad Elche',
      hospital_ciudad: 'Elche',
    });
  const hospitalGeneralElda = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital General de Elda',
      hospital_alias: 'General Elda',
      hospital_ciudad: 'Elda',
    });
  const hospitalTorrevieja = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de Torrevieja',
      hospital_alias: 'Torrevieja',
      hospital_ciudad: 'Torrevieja',
    });
  const hospitalGeneralCastellon = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital General de Castellón',
      hospital_alias: 'General Castellón',
      hospital_ciudad: 'Castellón',
    });
  const hospitalLaPlana = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de la Plana',
      hospital_alias: 'La Plana',
      hospital_ciudad: 'Vila-real',
    });
  const hospitalSagunto = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de Sagunto',
      hospital_alias: 'Sagunto',
      hospital_ciudad: 'Sagunto',
    });
  const hospitalLaRibera = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de la Ribera',
      hospital_alias: 'La Ribera',
      hospital_ciudad: 'Alzira',
    });
  const hospitalLluisAlcanyis = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Lluís Alcanyís',
      hospital_alias: 'Lluís Alcanyís',
      hospital_ciudad: 'Xàtiva',
    });
  const hospitalVirgenLirios = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Virgen de los Lirios',
      hospital_alias: 'Virgen de los Lirios',
      hospital_ciudad: 'Alcoi',
    });
  const hospitalComarcalVinaros = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital Comarcal de Vinaròs',
      hospital_alias: 'Vinaròs',
      hospital_ciudad: 'Vinaròs',
    });
  const hospitalDenia = await dataSource.getRepository(HospitalOrmEntity).save({
    hospital_desc: 'Hospital de Dénia',
    hospital_alias: 'Dénia',
    hospital_ciudad: 'Dénia',
  });
  const hospitalOntinyent = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de Ontinyent',
      hospital_alias: 'Ontinyent',
      hospital_ciudad: 'Ontinyent',
    });
  const hospitalGandia = await dataSource
    .getRepository(HospitalOrmEntity)
    .save({
      hospital_desc: 'Hospital de Gandía',
      hospital_alias: 'Gandía',
      hospital_ciudad: 'Gandía',
    });
  // #endregion

  // #region >> Tipos de corse
  const tipoRigido = await dataSource.getRepository(TipoCorseOrmEntity).save({
    tipo_desc:
      'Corsé rígido - Proporciona máximo soporte y corrección para deformidades severas',
    tipo_alias: 'Rígido',
  });

  const tipoBlando = await dataSource.getRepository(TipoCorseOrmEntity).save({
    tipo_desc:
      'Corsé blando - Soporte flexible para correcciones menores y comodidad',
    tipo_alias: 'Blando',
  });

  const tipoTLSO = await dataSource.getRepository(TipoCorseOrmEntity).save({
    tipo_desc:
      'TLSO (Thoraco-Lumbo-Sacral Orthosis) - Control de columna torácica, lumbar y sacra',
    tipo_alias: 'TLSO',
  });

  const tipoBoston = await dataSource.getRepository(TipoCorseOrmEntity).save({
    tipo_desc: 'Corsé Boston - Diseño bajo perfil para escoliosis toracolumbar',
    tipo_alias: 'Boston',
  });

  const tipoMilwaukee = await dataSource
    .getRepository(TipoCorseOrmEntity)
    .save({
      tipo_desc:
        'Corsé Milwaukee - Soporte cervical incluido para curvas torácicas altas',
      tipo_alias: 'Milwaukee',
    });

  const tipoCharleston = await dataSource
    .getRepository(TipoCorseOrmEntity)
    .save({
      tipo_desc: 'Corsé Charleston - Uso nocturno con hipercorrección lateral',
      tipo_alias: 'Charleston',
    });

  const tipoCheneauGensingen = await dataSource
    .getRepository(TipoCorseOrmEntity)
    .save({
      tipo_desc:
        'Corsé Chêneau-Gensingen - Corrección 3D específica para cada paciente',
      tipo_alias: 'Chêneau-Gensingen',
    });

  const tipoRigo = await dataSource.getRepository(TipoCorseOrmEntity).save({
    tipo_desc:
      'Corsé Rigo - Sistema modular basado en clasificación radiológica',
    tipo_alias: 'Rigo',
  });

  const tipoLSO = await dataSource.getRepository(TipoCorseOrmEntity).save({
    tipo_desc:
      'LSO (Lumbo-Sacral Orthosis) - Soporte específico para región lumbar y sacra',
    tipo_alias: 'LSO',
  });

  const tipoHiperextension = await dataSource
    .getRepository(TipoCorseOrmEntity)
    .save({
      tipo_desc:
        'Corsé de hiperextensión - Para fracturas por compresión y cifosis',
      tipo_alias: 'Hiperextensión',
    });
  //#endregion

  // #region >> Corses
  const corse1 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'Boston Pediátrico',
    corse_hospital_cod: hospitalClinicoUniversitarioValencia.hospital_cod,
    corse_tipo_cod: tipoBoston.tipo_cod,
  });

  const corse2 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'Rígido Adulto',
    corse_hospital_cod: hospitalUniversitarioLaFe.hospital_cod,
    corse_tipo_cod: tipoRigido.tipo_cod,
  });

  const corse3 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'Milwaukee Juvenil',
    corse_hospital_cod: hospitalGeneralUniversitarioAlicante.hospital_cod,
    corse_tipo_cod: tipoMilwaukee.tipo_cod,
  });

  const corse4 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'TLSO Deportivo',
    corse_hospital_cod: hospitalUniversitarioSanJuanAlicante.hospital_cod,
    corse_tipo_cod: tipoTLSO.tipo_cod,
  });

  const corse5 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'Chêneau Custom',
    corse_hospital_cod: hospitalClinicoUniversitarioValencia.hospital_cod,
    corse_tipo_cod: tipoCheneauGensingen.tipo_cod,
  });

  const corse6 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'Charleston Nocturno',
    corse_hospital_cod: hospitalGeneralCastellon.hospital_cod,
    corse_tipo_cod: tipoCharleston.tipo_cod,
  });

  const corse7 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'LSO Lumbar',
    corse_hospital_cod: hospitalUniversitarioLaFe.hospital_cod,
    corse_tipo_cod: tipoLSO.tipo_cod,
  });

  const corse8 = await dataSource.getRepository(CorseOrmEntity).save({
    corse_alias: 'Rigo Modular',
    corse_hospital_cod: hospitalDenia.hospital_cod,
    corse_tipo_cod: tipoRigo.tipo_cod,
  });
  //#endregion

  // #region >> Pacientes
  const paciente1 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Juan Pérez - Escoliosis Lumbar',
    paciente_vd_idu: 'PAC001',
    paciente_vd_email: 'juan.perez@email.com',
    paciente_vd_birthday: new Date('1995-03-15'),
    paciente_vd_nombre: 'Juan',
    paciente_vd_apellido1: 'Pérez',
    paciente_vd_apellido2: 'García',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalClinicoUniversitarioValencia.hospital_cod,
  });

  const paciente2 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'María López - Cifosis Torácica',
    paciente_vd_idu: 'PAC002',
    paciente_vd_email: 'maria.lopez@email.com',
    paciente_vd_birthday: new Date('1988-07-22'),
    paciente_vd_nombre: 'María',
    paciente_vd_apellido1: 'López',
    paciente_vd_apellido2: 'Martínez',
    paciente_vd_genero: 'femenino',
    paciente_hospital_cod: hospitalUniversitarioLaFe.hospital_cod,
  });

  const paciente3 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Carlos Ruiz - Escoliosis Doble Curva',
    paciente_vd_idu: 'PAC003',
    paciente_vd_email: 'carlos.ruiz@email.com',
    paciente_vd_birthday: new Date('2005-11-08'),
    paciente_vd_nombre: 'Carlos',
    paciente_vd_apellido1: 'Ruiz',
    paciente_vd_apellido2: 'Fernández',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalGeneralUniversitarioValencia.hospital_cod,
  });

  const paciente4 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Ana García - Lordosis Lumbar',
    paciente_vd_idu: 'PAC004',
    paciente_vd_email: 'ana.garcia@email.com',
    paciente_vd_birthday: new Date('1992-01-12'),
    paciente_vd_nombre: 'Ana',
    paciente_vd_apellido1: 'García',
    paciente_vd_apellido2: 'Rodríguez',
    paciente_vd_genero: 'femenino',
    paciente_hospital_cod: hospitalUniversitarioDoctorPeset.hospital_cod,
  });

  const paciente5 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'David Moreno - Escoliosis Idiopática',
    paciente_vd_idu: 'PAC005',
    paciente_vd_email: 'david.moreno@email.com',
    paciente_vd_birthday: new Date('2008-05-30'),
    paciente_vd_nombre: 'David',
    paciente_vd_apellido1: 'Moreno',
    paciente_vd_apellido2: 'Sánchez',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalManises.hospital_cod,
  });

  const paciente6 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Laura Hernández - Cifosis Postural',
    paciente_vd_idu: 'PAC006',
    paciente_vd_email: 'laura.hernandez@email.com',
    paciente_vd_birthday: new Date('1999-09-14'),
    paciente_vd_nombre: 'Laura',
    paciente_vd_apellido1: 'Hernández',
    paciente_vd_apellido2: 'Torres',
    paciente_vd_genero: 'femenino',
    paciente_hospital_cod: hospitalGeneralUniversitarioAlicante.hospital_cod,
  });

  const paciente7 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Miguel Torres - Escoliosis Neuromuscular',
    paciente_vd_idu: 'PAC007',
    paciente_vd_email: 'miguel.torres@email.com',
    paciente_vd_birthday: new Date('1985-12-03'),
    paciente_vd_nombre: 'Miguel',
    paciente_vd_apellido1: 'Torres',
    paciente_vd_apellido2: 'Jiménez',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalUniversitarioSanJuanAlicante.hospital_cod,
  });

  const paciente8 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Elena Díaz - Hiperlordosis',
    paciente_vd_idu: 'PAC008',
    paciente_vd_email: 'elena.diaz@email.com',
    paciente_vd_birthday: new Date('2002-04-18'),
    paciente_vd_nombre: 'Elena',
    paciente_vd_apellido1: 'Díaz',
    paciente_vd_apellido2: 'Morales',
    paciente_vd_genero: 'femenino',
    paciente_hospital_cod: hospitalUniversidadElche.hospital_cod,
  });

  const paciente9 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Pablo Romero - Escoliosis Progresiva',
    paciente_vd_idu: 'PAC009',
    paciente_vd_email: 'pablo.romero@email.com',
    paciente_vd_birthday: new Date('2010-08-25'),
    paciente_vd_nombre: 'Pablo',
    paciente_vd_apellido1: 'Romero',
    paciente_vd_apellido2: 'Vega',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalGeneralElda.hospital_cod,
  });

  const paciente10 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Carmen Blanco - Deformidad Espinal',
    paciente_vd_idu: 'PAC010',
    paciente_vd_email: 'carmen.blanco@email.com',
    paciente_vd_birthday: new Date('1978-02-07'),
    paciente_vd_nombre: 'Carmen',
    paciente_vd_apellido1: 'Blanco',
    paciente_vd_apellido2: 'Herrera',
    paciente_vd_genero: 'femenino',
    paciente_hospital_cod: hospitalTorrevieja.hospital_cod,
  });

  const paciente11 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Andrés Molina - Escoliosis Torácica',
    paciente_vd_idu: 'PAC011',
    paciente_vd_email: 'andres.molina@email.com',
    paciente_vd_birthday: new Date('1996-10-11'),
    paciente_vd_nombre: 'Andrés',
    paciente_vd_apellido1: 'Molina',
    paciente_vd_apellido2: 'Castro',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalGeneralCastellon.hospital_cod,
  });

  const paciente12 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Lucía Ramos - Cifosis Estructural',
    paciente_vd_idu: 'PAC012',
    paciente_vd_email: 'lucia.ramos@email.com',
    paciente_vd_birthday: new Date('2003-06-19'),
    paciente_vd_nombre: 'Lucía',
    paciente_vd_apellido1: 'Ramos',
    paciente_vd_apellido2: 'Ortega',
    paciente_vd_genero: 'femenino',
    paciente_hospital_cod: hospitalLaPlana.hospital_cod,
  });

  const paciente13 = await dataSource.getRepository(PacienteOrmEntity).save({
    paciente_alias: 'Javier Silva - Escoliosis Congénita',
    paciente_vd_idu: 'PAC013',
    paciente_vd_email: 'javier.silva@email.com',
    paciente_vd_birthday: new Date('1982-11-27'),
    paciente_vd_nombre: 'Javier',
    paciente_vd_apellido1: 'Silva',
    paciente_vd_apellido2: 'Mendoza',
    paciente_vd_genero: 'masculino',
    paciente_hospital_cod: hospitalSagunto.hospital_cod,
  });
  //#endregion

  // #region >> Users
  const admin = await dataSource.getRepository(UserOrmEntity).save({
    email: 'admin@sentinel.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['admin'],
  });

  const drGomezUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'carlos.gomez@hospital.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['medico'],
  });

  const draSanchezUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'ana.sanchez@hospital.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['medico'],
  });

  const drMartinezUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'luis.martinez@hospital.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['medico'],
  });

  const draFernandezUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'maria.fernandez@hospital.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['medico'],
  });

  const drRodriguezUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'pedro.rodriguez@hospital.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['medico'],
  });

  const draLopezUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'sofia.lopez@hospital.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['medico'],
  });

  const mobileUser = await dataSource.getRepository(UserOrmEntity).save({
    email: 'mobile@sentinel.com',
    passwordHash: await bcrypt.hash('123456', 10),
    roles: ['mobile'],
  });
  // #endregion

  // #region >> Médicos
  const medico1 = await dataSource.getRepository(MedicoOrmEntity).save({
    medico_alias: 'Dr. Gómez - Traumatología',
    medico_email: 'carlos.gomez@hospital.com',
    medico_nombre: 'Carlos',
    medico_apellido1: 'Gómez',
    medico_apellido2: 'Ruiz',
    medico_hospital_cod: hospitalClinicoUniversitarioValencia.hospital_cod,
    user: drGomezUser,
  });

  const medico2 = await dataSource.getRepository(MedicoOrmEntity).save({
    medico_alias: 'Dra. Sánchez - Ortopedia',
    medico_email: 'ana.sanchez@hospital.com',
    medico_nombre: 'Ana',
    medico_apellido1: 'Sánchez',
    medico_apellido2: 'Torres',
    medico_hospital_cod: hospitalUniversitarioLaFe.hospital_cod,
    user: draSanchezUser,
  });

  const medico3 = await dataSource.getRepository(MedicoOrmEntity).save({
    medico_alias: 'Dr. Martínez - Rehabilitación',
    medico_email: 'luis.martinez@hospital.com',
    medico_nombre: 'Luis',
    medico_apellido1: 'Martínez',
    medico_apellido2: 'García',
    medico_hospital_cod: hospitalGeneralUniversitarioValencia.hospital_cod,
    user: drMartinezUser,
  });

  const medico4 = await dataSource.getRepository(MedicoOrmEntity).save({
    medico_alias: 'Dra. Fernández - Columna',
    medico_email: 'maria.fernandez@hospital.com',
    medico_nombre: 'María',
    medico_apellido1: 'Fernández',
    medico_apellido2: 'Moreno',
    medico_hospital_cod: hospitalGeneralUniversitarioAlicante.hospital_cod,
    user: draFernandezUser,
  });

  const medico5 = await dataSource.getRepository(MedicoOrmEntity).save({
    medico_alias: 'Dr. Rodríguez - Ortesis',
    medico_email: 'pedro.rodriguez@hospital.com',
    medico_nombre: 'Pedro',
    medico_apellido1: 'Rodríguez',
    medico_apellido2: 'Jiménez',
    medico_hospital_cod: hospitalUniversitarioDoctorPeset.hospital_cod,
    user: drRodriguezUser,
  });

  const medico6 = await dataSource.getRepository(MedicoOrmEntity).save({
    medico_alias: 'Dra. López - Escoliosis',
    medico_email: 'sofia.lopez@hospital.com',
    medico_nombre: 'Sofía',
    medico_apellido1: 'López',
    medico_apellido2: 'Herrera',
    medico_hospital_cod: hospitalGeneralCastellon.hospital_cod,
    user: draLopezUser,
  });
  //#endregion

  // #region >> Sesiones
  const sesion1 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Sesión Inicial - Juan Pérez',
    sesion_timestamp: Date.now() - 7 * 24 * 60 * 60 * 1000, // Hace 7 días
    sesion_paciente_cod: paciente1.paciente_cod,
    sesion_corse_cod: corse1.corse_cod,
  });

  const sesion2 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Control Semanal - María López',
    sesion_timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000, // Hace 5 días
    sesion_paciente_cod: paciente2.paciente_cod,
    sesion_corse_cod: corse2.corse_cod,
  });

  const sesion3 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Seguimiento - Carlos Ruiz',
    sesion_timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000, // Hace 3 días
    sesion_paciente_cod: paciente3.paciente_cod,
    sesion_corse_cod: corse3.corse_cod,
  });

  const sesion4 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Revisión Mensual - Ana García',
    sesion_timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000, // Hace 2 días
    sesion_paciente_cod: paciente4.paciente_cod,
    sesion_corse_cod: corse4.corse_cod,
  });

  const sesion5 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Evaluación - David Moreno',
    sesion_timestamp: Date.now() - 1 * 24 * 60 * 60 * 1000, // Hace 1 día
    sesion_paciente_cod: paciente5.paciente_cod,
    sesion_corse_cod: corse5.corse_cod,
  });

  const sesion6 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Control Nocturno - Laura Hernández',
    sesion_timestamp: Date.now() - 12 * 60 * 60 * 1000, // Hace 12 horas
    sesion_paciente_cod: paciente6.paciente_cod,
    sesion_corse_cod: corse6.corse_cod,
  });

  const sesion7 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Terapia Intensiva - Miguel Torres',
    sesion_timestamp: Date.now() - 6 * 60 * 60 * 1000, // Hace 6 horas
    sesion_paciente_cod: paciente7.paciente_cod,
    sesion_corse_cod: corse7.corse_cod,
  });

  const sesion8 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Ajuste Modular - Elena Díaz',
    sesion_timestamp: Date.now() - 2 * 60 * 60 * 1000, // Hace 2 horas
    sesion_paciente_cod: paciente8.paciente_cod,
    sesion_corse_cod: corse8.corse_cod,
  });

  const sesion9 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Progreso Infantil - Pablo Romero',
    sesion_timestamp: Date.now() - 30 * 60 * 1000, // Hace 30 minutos
    sesion_paciente_cod: paciente9.paciente_cod,
    sesion_corse_cod: corse1.corse_cod,
  });

  const sesion10 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Sesión Actual - Carmen Blanco',
    sesion_timestamp: Date.now(), // Ahora
    sesion_paciente_cod: paciente10.paciente_cod,
    sesion_corse_cod: corse2.corse_cod,
  });

  const sesion11 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Segunda Sesión - Juan Pérez',
    sesion_timestamp: Date.now() - 4 * 24 * 60 * 60 * 1000, // Hace 4 días
    sesion_paciente_cod: paciente1.paciente_cod,
    sesion_corse_cod: corse1.corse_cod,
  });

  const sesion12 = await dataSource.getRepository(SesionOrmEntity).save({
    sesion_alias: 'Control Postural - Andrés Molina',
    sesion_timestamp: Date.now() - 8 * 60 * 60 * 1000, // Hace 8 horas
    sesion_paciente_cod: paciente11.paciente_cod,
    sesion_corse_cod: corse3.corse_cod,
  });
  // #endregion

  // #region >> Medidas
  // Sesión 1 - Juan Pérez (múltiples medidas a lo largo del tiempo)
  const baseTime1 = Date.now() - 7 * 24 * 60 * 60 * 1000;
  for (let i = 0; i < 50; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion1.sesion_cod,
      medida_timestamp: baseTime1 + i * 2 * 60 * 1000, // Cada 2 minutos
      medida_valor: Math.floor(95 + Math.random() * 11), // Entre 95-105
      medida_sensor1: Math.floor(8 + Math.random() * 5), // Entre 8-12
      medida_sensor2: Math.floor(18 + Math.random() * 5), // Entre 18-22
      medida_sensor3: Math.floor(28 + Math.random() * 5), // Entre 28-32
    });
  }

  // Sesión 2 - María López
  const baseTime2 = Date.now() - 5 * 24 * 60 * 60 * 1000;
  for (let i = 0; i < 45; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion2.sesion_cod,
      medida_timestamp: baseTime2 + i * 3 * 60 * 1000, // Cada 3 minutos
      medida_valor: Math.floor(110 + Math.random() * 16), // Entre 110-125
      medida_sensor1: Math.floor(12 + Math.random() * 7), // Entre 12-18
      medida_sensor2: Math.floor(22 + Math.random() * 7), // Entre 22-28
      medida_sensor3: Math.floor(32 + Math.random() * 7), // Entre 32-38
    });
  }

  // Sesión 3 - Carlos Ruiz
  const baseTime3 = Date.now() - 3 * 24 * 60 * 60 * 1000;
  for (let i = 0; i < 60; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion3.sesion_cod,
      medida_timestamp: baseTime3 + i * 90 * 1000, // Cada 1.5 minutos
      medida_valor: Math.floor(88 + Math.random() * 13), // Entre 88-100
      medida_sensor1: Math.floor(5 + Math.random() * 9), // Entre 5-13
      medida_sensor2: Math.floor(15 + Math.random() * 9), // Entre 15-23
      medida_sensor3: Math.floor(25 + Math.random() * 9), // Entre 25-33
    });
  }

  // Sesión 4 - Ana García
  const baseTime4 = Date.now() - 2 * 24 * 60 * 60 * 1000;
  for (let i = 0; i < 40; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion4.sesion_cod,
      medida_timestamp: baseTime4 + i * 4 * 60 * 1000, // Cada 4 minutos
      medida_valor: Math.floor(102 + Math.random() * 9), // Entre 102-110
      medida_sensor1: Math.floor(9 + Math.random() * 4), // Entre 9-12
      medida_sensor2: Math.floor(19 + Math.random() * 4), // Entre 19-22
      medida_sensor3: Math.floor(29 + Math.random() * 4), // Entre 29-32
    });
  }

  // Sesión 5 - David Moreno
  const baseTime5 = Date.now() - 1 * 24 * 60 * 60 * 1000;
  for (let i = 0; i < 55; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion5.sesion_cod,
      medida_timestamp: baseTime5 + i * 2.5 * 60 * 1000, // Cada 2.5 minutos
      medida_valor: Math.floor(92 + Math.random() * 17), // Entre 92-108
      medida_sensor1: Math.floor(7 + Math.random() * 8), // Entre 7-14
      medida_sensor2: Math.floor(17 + Math.random() * 8), // Entre 17-24
      medida_sensor3: Math.floor(27 + Math.random() * 8), // Entre 27-34
    });
  }

  // Sesión 6 - Laura Hernández
  const baseTime6 = Date.now() - 12 * 60 * 60 * 1000;
  for (let i = 0; i < 35; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion6.sesion_cod,
      medida_timestamp: baseTime6 + i * 5 * 60 * 1000, // Cada 5 minutos
      medida_valor: Math.floor(115 + Math.random() * 11), // Entre 115-125
      medida_sensor1: Math.floor(13 + Math.random() * 5), // Entre 13-17
      medida_sensor2: Math.floor(23 + Math.random() * 5), // Entre 23-27
      medida_sensor3: Math.floor(33 + Math.random() * 5), // Entre 33-37
    });
  }

  // Sesión 7 - Miguel Torres
  const baseTime7 = Date.now() - 6 * 60 * 60 * 1000;
  for (let i = 0; i < 48; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion7.sesion_cod,
      medida_timestamp: baseTime7 + i * 2.2 * 60 * 1000, // Cada 2.2 minutos
      medida_valor: Math.floor(85 + Math.random() * 19), // Entre 85-103
      medida_sensor1: Math.floor(4 + Math.random() * 10), // Entre 4-13
      medida_sensor2: Math.floor(14 + Math.random() * 10), // Entre 14-23
      medida_sensor3: Math.floor(24 + Math.random() * 10), // Entre 24-33
    });
  }

  // Sesión 8 - Elena Díaz
  const baseTime8 = Date.now() - 2 * 60 * 60 * 1000;
  for (let i = 0; i < 42; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion8.sesion_cod,
      medida_timestamp: baseTime8 + i * 3.5 * 60 * 1000, // Cada 3.5 minutos
      medida_valor: Math.floor(108 + Math.random() * 13), // Entre 108-120
      medida_sensor1: Math.floor(11 + Math.random() * 6), // Entre 11-16
      medida_sensor2: Math.floor(21 + Math.random() * 6), // Entre 21-26
      medida_sensor3: Math.floor(31 + Math.random() * 6), // Entre 31-36
    });
  }

  // Sesión 9 - Pablo Romero
  const baseTime9 = Date.now() - 30 * 60 * 1000;
  for (let i = 0; i < 25; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion9.sesion_cod,
      medida_timestamp: baseTime9 + i * 60 * 1000, // Cada 1 minuto
      medida_valor: Math.floor(97 + Math.random() * 7), // Entre 97-103
      medida_sensor1: Math.floor(8.5 + Math.random() * 3), // Entre 8.5-10.5 (redondeado)
      medida_sensor2: Math.floor(18.5 + Math.random() * 3), // Entre 18.5-20.5
      medida_sensor3: Math.floor(28.5 + Math.random() * 3), // Entre 28.5-30.5
    });
  }

  // Sesión 10 - Carmen Blanco (sesión actual)
  const baseTime10 = Date.now() - 60 * 60 * 1000; // Empezó hace 1 hora
  for (let i = 0; i < 30; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion10.sesion_cod,
      medida_timestamp: baseTime10 + i * 2 * 60 * 1000, // Cada 2 minutos
      medida_valor: Math.floor(112 + Math.random() * 9), // Entre 112-120
      medida_sensor1: Math.floor(12 + Math.random() * 4), // Entre 12-15
      medida_sensor2: Math.floor(22 + Math.random() * 4), // Entre 22-25
      medida_sensor3: Math.floor(32 + Math.random() * 4), // Entre 32-35
    });
  }

  // Sesión 11 - Segunda sesión de Juan Pérez
  const baseTime11 = Date.now() - 4 * 24 * 60 * 60 * 1000;
  for (let i = 0; i < 38; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion11.sesion_cod,
      medida_timestamp: baseTime11 + i * 3.8 * 60 * 1000, // Cada 3.8 minutos
      medida_valor: Math.floor(98 + Math.random() * 10), // Entre 98-107
      medida_sensor1: Math.floor(9 + Math.random() * 4), // Entre 9-12.5
      medida_sensor2: Math.floor(19 + Math.random() * 4), // Entre 19-22.5
      medida_sensor3: Math.floor(29 + Math.random() * 4), // Entre 29-32.5
    });
  }

  // Sesión 12 - Andrés Molina
  const baseTime12 = Date.now() - 8 * 60 * 60 * 1000;
  for (let i = 0; i < 52; i++) {
    await dataSource.getRepository(MedidaOrmEntity).save({
      medida_sesion_cod: sesion12.sesion_cod,
      medida_timestamp: baseTime12 + i * 2.8 * 60 * 1000, // Cada 2.8 minutos
      medida_valor: Math.floor(89 + Math.random() * 15), // Entre 89-103
      medida_sensor1: Math.floor(6 + Math.random() * 9), // Entre 6-14
      medida_sensor2: Math.floor(16 + Math.random() * 9), // Entre 16-24
      medida_sensor3: Math.floor(26 + Math.random() * 9), // Entre 26-34
    });
  }
  // #endregion

  await dataSource.destroy();
  console.log('Seed ejecutado correctamente');
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
