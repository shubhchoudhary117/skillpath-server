import { CustomError } from "@src/Errors/CustomError";
import examNodeService from "../exam-node/exam-node.service";
import { CreateCourseDto } from "./dtos/createCourse.dto";
import { Course } from "./entities/Course.entity";
import { HttpStatusCode } from "axios";
import { CourseRepository } from "./course.repository";
import { AppDataSource } from "@src/configuration/database";


class CourseService {
    private readonly courseRepo: CourseRepository;
    constructor() {
        this.courseRepo = new CourseRepository(AppDataSource);
    }

    public async createCourse(payload: CreateCourseDto & { thumbnail?: string }): Promise<Course> {
        console.log(payload)
        let exam = await examNodeService.getExamTreeById(payload.examId);
        const existCourse=await this.courseRepo.findOne({where:{title:payload.title,targetYear:payload.targetYear}});

        if(existCourse){
            throw new CustomError(HttpStatusCode.BadRequest,"Course Already Exist")
        }
    
        if (!exam) {
            throw new CustomError(HttpStatusCode.BadRequest, "Exam Not Found");
        }

        const newCourse = new Course();
        newCourse.title = payload.title;
        newCourse.description = payload.description;
        newCourse.targetYear = payload.targetYear;
        newCourse.language = payload.language;
        newCourse.thumbnail = payload.thumbnail || "";
        newCourse.exam=exam;


        return this.courseRepo.create(newCourse)
    }

    public async findCourseById(courseId:string):Promise<Course | null>{
      return  this.courseRepo.findById(courseId);
    }

    public async getAllCourses():Promise<Course[] | null>{
        return this.courseRepo.findAll();
    }
}

export default new CourseService();