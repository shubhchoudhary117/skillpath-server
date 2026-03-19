import { BaseRepository } from "@src/shared/repositories/base.repository";
import { Admin } from "../entities/admin.entity";
import { DataSource } from "typeorm";


export class AdminRepository extends BaseRepository<Admin>{
    constructor(dataSource:DataSource)
    {
        super(Admin,dataSource)
    }
}