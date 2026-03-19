import { AppDataSource } from "@src/configuration/database";
import { AdminRepository } from "../repositories/admin.repository";
import { Admin } from "../entities/admin.entity";
import { CustomError } from "@src/Errors/CustomError";
import { HttpStatusCode } from "axios";


class AdminService {
    private readonly adminRepo: AdminRepository;
    constructor() {
        this.adminRepo = new AdminRepository(AppDataSource);
    }

    public async getAdmin(adminId: string): Promise<Admin | null> {
        const admin = this.adminRepo.findById(adminId);
        if (!admin) throw new CustomError(HttpStatusCode.Unauthorized, "User Not Found");
        return admin;
    }

    public async getAdminById(id:string):Promise<Admin | null>{
        const admin=await this.adminRepo.findById(id);
        return admin;
    }
}

export default new AdminService;