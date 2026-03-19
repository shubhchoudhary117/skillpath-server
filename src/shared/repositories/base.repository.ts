import { DataSource, Repository, ObjectLiteral, DeepPartial, FindOneOptions, SelectQueryBuilder, FindManyOptions } from "typeorm";

export class BaseRepository<T extends ObjectLiteral> {
    protected readonly repo: Repository<T>;

    constructor(entity: { new(): T }, dataSource: DataSource) {
        this.repo = dataSource.getRepository(entity);
    }

    // Create new entity
    async create(payload: DeepPartial<T>): Promise<T> {
        const entity = this.repo.create(payload as DeepPartial<T>);
        return await this.repo.save(entity as T);
    }

    // Find by ID
    async findById(id: number | string): Promise<T | null> {
        return await this.repo.findOne({ where: { id } } as any);
    }

    // Find all
    async findAll(): Promise<T[]> {
        return await this.repo.find();
    }

    // Update entity
    async update(id: number | string, payload: DeepPartial<T>): Promise<T | null> {
        await this.repo.update(id, payload as any);
        return this.findById(id);
    }

    // Delete entity
    async delete(id: number | string): Promise<void> {
        await this.repo.delete(id);
    }

    async findOne(options: FindOneOptions<T>): Promise<T | null> {
        return await this.repo.findOne(options);
    }

    async remove(entity: T): Promise<void> {
        await this.repo.remove(entity);
    }

    // Save entity
    async save(entity: T): Promise<T> {
        return await this.repo.save(entity);
    }

    async find(options: FindManyOptions<T>): Promise<T[]> {
        return await this.repo.find(options);
    }
    createQueryBuilder(alias: string): SelectQueryBuilder<T> {
    return this.repo.createQueryBuilder(alias);
  }
}
