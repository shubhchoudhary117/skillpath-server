import { payloadChecker } from "@src/utils/checkers/payloadChecker";
import { UserI } from "./user.types";
import { Json } from "twilio/lib/interfaces";
import { mobileScheama } from "@src/modules/auth/auth.schema";
import { AuthRequest } from "@src/middlewares/auth.middleware";
import { HttpStatusCode } from "@src/utils/codes/httpStatusCode";
import { Request, Response } from 'express';
import HTTP_STATUS_CODES from "@src/common/constants/HTTP_STATUS_CODES";
import { AppDataSource } from "@src/configuration/database";
import { updateSingleDataUserSchema, updateUserNameSchema } from "./user.schema";
import { UpdateUserExamDto } from "./dto/UpdateUserExamDto";
import { CustomError } from "@src/Errors/CustomError";
import userService from "./services/user.service";


class UserController {


    public async updateUserName(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const userId = req.user?.id;
            console.log(req.user)

            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED)
                    .json({ message: 'Unauthorized',success:false, });
            }

            // Validate payload
            await payloadChecker(updateUserNameSchema, req.body);

            const updatedUser = await userService.updateUser(userId, req.body)

            return res.status(HttpStatusCode.OK).json({
                success:true,
                msg: "User successfully registered",
                data: updatedUser
            });
        } catch (error: any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER).json({
                success:false,
                msg: error.message || "Something went wrong"
            });
        }
    }

    public async updateUserBasicProfileInfo(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const userId = req.user?.id;

            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED)
                    .json({ message: 'Unauthorized' });
            }

            const updatedUser = await userService.updateUser(userId, req.body)
            
            return res.status(HttpStatusCode.OK).json({
                success:true,
                msg: "User profile updated successfully",
                data: updatedUser
            });
        } catch (error: any) {
            return res.status(HttpStatusCode.INTERNAL_SERVER).json({
               success:false,
                msg: error.message || "Something went wrong"
            });
        }
    }


    public async getUser(req: AuthRequest, res: Response): Promise<Response> {
        try {
            const userId = req.user?.id;

            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED).json({
                    message: 'Unauthorized',
                    success:false
                });
            }

            const user = await userService.getUser(userId);

            return res.status(HttpStatusCode.OK).json({
                success: true,
                data: user
            });

        } catch (error: any) {
            return res.status(500).json({
               success:false,
                message: error.message || 'Something went wrong'
            });
        }
    }

    public async updateUserExam(req: AuthRequest, res: Response): Promise<Response> {
        try {
            let userId = req?.user?.id;
            const dto: UpdateUserExamDto = req.body;

            if (!userId) {
                return res.status(HttpStatusCode.UNAUTHORIZED).json({
                   success:false,
                    message: 'User not authenticated',
                });
            }

            let data = await userService.updateUserExamDetails(userId, dto);

            return res.status(HttpStatusCode.OK).json({
                success: true,
                data,
                msg:"Exam Updated Successfull"
            })

        } catch (error) {
            return res.status(500).json({
                success:false,
                message: error.message || 'Something went wrong'
            });
        }
    }

}

export default new UserController();