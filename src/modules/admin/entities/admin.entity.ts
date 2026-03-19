import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    Index,
} from "typeorm";
import { AdminRole } from "../admin.roles";
import { AdminStatus } from "../admin.enums";
import { User_Status_Enums } from "@src/modules/user/enums/user.enums";

@Entity("admins")
export class Admin {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Index({ unique: true })
    @Column({ length: 10 })
    mobile!: string;

    @Column({ length: 50 })
    name!: string;

    @Column({ nullable: true })
    email?: string;

   

    @Column({
        type: "enum",
        enum: AdminRole,
        default: AdminRole.TEACHER,
    })
    role!: AdminRole;

    @Column({
        type: "enum",
        enum: AdminStatus,
        default: AdminStatus.ACTIVE,
    })
    status!: AdminStatus;


    @Column({ type: "timestamp", nullable: true })
    forceLogoutAt?: Date;


    @Column({ nullable: true })
    createdBy?: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
