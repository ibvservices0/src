import { DeepPartial } from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { IGenericRepository } from './base.repository';

export class BaseService<T, CreateDto = any, UpdateDto = any> {
  constructor(protected readonly repository: IGenericRepository<T>) {}

  findAll() {
    return this.repository.getAll();
  }

  findOne(id: string) {
    return this.repository.getById(id);
  }

  create(dto: CreateDto) {
    return this.repository.create(dto as DeepPartial<T>);
  }

  update(id: string, dto: UpdateDto) {
    return this.repository.update(id, dto as QueryDeepPartialEntity<T>);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }

  /**
   * Cuenta el número total de registros en la entidad
   * @returns Número total de registros
   */
  count() {
    return this.repository.count();
  }
}
