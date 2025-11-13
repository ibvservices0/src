import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindManyOptions,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';

export interface SortOptions {
  field: string;
  direction: 'ASC' | 'DESC';
}

export interface IGenericRepository<T> {
  getAll(options?: FindManyOptions<T>, sortOptions?: SortOptions): Promise<T[]>;
  getById(id: string): Promise<T | null>;
  create(data: DeepPartial<T>): Promise<T>;
  update(id: string, data: QueryDeepPartialEntity<T>): Promise<T>;
  delete(id: string): Promise<void>;
  count(options?: FindManyOptions<T>): Promise<number>;
}

export class BaseRepository<T extends ObjectLiteral>
  implements IGenericRepository<T>
{
  constructor(
    @InjectRepository(Object) protected readonly repo: Repository<T>,
    private readonly idField: string = 'id',
  ) {}

  getAll(options?: FindManyOptions<T>, sortOptions?: SortOptions) {
    // Si se especifican opciones de ordenación, aplicarlas
    if (sortOptions) {
      const { field, direction } = sortOptions;

      // Combinar opciones existentes con el ordenamiento
      const queryOptions: FindManyOptions<T> = {
        ...options,
        order: {
          [field]: direction,
        } as FindManyOptions<T>['order'],
      };

      return this.repo.find(queryOptions);
    }

    // Si no hay opciones de ordenación, usar las opciones tal como están
    return this.repo.find(options);
  }

  getById(id: string) {
    return this.repo.findOne({
      where: { [this.idField]: id } as FindOptionsWhere<T>,
    });
  }

  async create(data: DeepPartial<T>) {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async update(id: string, data: QueryDeepPartialEntity<T>) {
    await this.repo.update({ [this.idField]: id } as FindOptionsWhere<T>, data);
    return (await this.getById(id)) as T;
  }

  async delete(id: string) {
    await this.repo.delete({ [this.idField]: id } as FindOptionsWhere<T>);
  }

  /**
   * Cuenta el número total de registros que coinciden con las opciones dadas
   * @param options - Opciones de filtrado (where, relations, etc.)
   * @returns Número total de registros
   */
  count(options?: FindManyOptions<T>) {
    return this.repo.count(options);
  }
}
