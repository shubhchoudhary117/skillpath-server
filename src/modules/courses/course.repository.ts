import { BaseRepository } from "@src/shared/repositories/base.repository";
import { Course } from "./entities/Course.entity";
import { DataSource } from "typeorm";



export class CourseRepository extends BaseRepository<Course> {
    constructor(dataSource: DataSource) {
        super(Course, dataSource);
    }
}

