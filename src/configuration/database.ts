import "reflect-metadata";
import { DataSource } from "typeorm";
import ENV from "@src/common/constants/ENV";
import { ExamNode } from "@src/modules/exam-node/exam-node.entity";
import { Course } from "@src/modules/courses/entities/Course.entity";
import { Batch } from "@src/modules/batch/entities/batch.entity";
import { BatchInclude } from "@src/modules/batch/entities/batch-includes.entity";
import { BatchPhase } from "@src/modules/batch/entities/batch-phase.entity";
import { BatchPhasePoint } from "@src/modules/batch/entities/batch-phase-points.entity";
import { BatchFAQ } from "@src/modules/batch/entities/batch-faqs.entity";
import { BatchDetail } from "@src/modules/batch/entities/batch-details.entity";
import { Test } from "@src/modules/tests/entities/test.entity";
import { TestSeries } from "@src/modules/test-series/entities/test-series.entity";
import { UserTestSeries } from "@src/modules/user/entities/user-test-series.entity";
import { TestSeriesDetails } from "@src/modules/test-series/entities/test-series-details.entity";
import { TestSeriesInclude } from "@src/modules/test-series/entities/test-series-includes.entity";
import { TestSeriesFAQs } from "@src/modules/test-series/entities/test-series-faqs.entity";
import User from "@src/modules/user/entities/user.entity";
import { BatchFeatures } from "@src/modules/batch/entities/batch-features.entity";
import { Admin } from "@src/modules/admin/entities/admin.entity";
import { Subject } from "@src/modules/metadata/subjects/entities/subject.entity";
import { Topic } from "@src/modules/metadata/topics/entities/topic.entity";
import { Question } from "@src/modules/questions-bank/entities/questions-bank.entity";
import { SubjectTopic } from "@src/modules/metadata/subject-topics/subject-topic.entity";
import { Option } from "@src/modules/questions-bank/options/option.entity";
import { TestQuestion } from "@src/modules/tests/entities/test-questions.entity";
import { TestInstructions } from "@src/modules/tests/TestInstructions/TestInstructions.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: ENV.DB_HOST,
  port: 5432,
  username: ENV.DB_USER,
  password: ENV.DB_PASSWORD,
  database: ENV.DB_NAME,
  synchronize: true,
  logging: true,
  entities: [User,ExamNode,Course, Course,
    Batch,
    BatchInclude,
    BatchPhase,
    BatchPhasePoint,
    BatchFAQ,BatchDetail,
    Test,
    Option,
    TestSeries,
    UserTestSeries,
    TestSeriesDetails,
    TestSeriesInclude,
    TestSeriesFAQs,
    UserTestSeries,
    BatchFeatures,
    Admin,
    Subject,
    Topic,
    Question,
    SubjectTopic,
    TestQuestion,
    TestInstructions
  ],
});


export async function bootstrapDatabase() {
  try {
    await AppDataSource.initialize();
    console.log("✅ Database connected");
  } catch (error) {
    console.error("❌ Database connection failed", error);
  }
}

